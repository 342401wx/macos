package com.macos.backend.service;

import com.macos.backend.dto.VfsNodeDto;
import com.macos.backend.entity.VfsNode;
import com.macos.backend.repository.VfsNodeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * VFS 服务类
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class VfsService {

    private final VfsNodeRepository vfsNodeRepository;

    // 默认用户根目录
    private static final String DEFAULT_ROOT_PATH = "/Users/Admin";

    /**
     * 获取整个文件系统树
     */
    public VfsNodeDto.NodeResponse getFileSystemTree() {
        log.info("获取文件系统树");
        
        // 获取根节点
        VfsNode root = vfsNodeRepository.findByPath("/")
                .orElseThrow(() -> new RuntimeException("根节点不存在"));
        
        // 构建树结构
        VfsNode tree = buildTree(root);
        
        return VfsNodeDto.NodeResponse.fromEntityTree(tree);
    }

    /**
     * 根据路径获取节点
     */
    public VfsNodeDto.NodeResponse getNodeByPath(String path) {
        log.info("获取节点: {}", path);
        
        // 验证路径安全性
        validatePath(path);
        
        VfsNode node = vfsNodeRepository.findByPath(path)
                .orElseThrow(() -> new RuntimeException("节点不存在: " + path));
        
        return VfsNodeDto.NodeResponse.fromEntity(node);
    }

    /**
     * 根据 ID 获取节点
     */
    public VfsNodeDto.NodeResponse getNodeById(String id) {
        log.info("获取节点: {}", id);
        
        VfsNode node = vfsNodeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("节点不存在: " + id));
        
        return VfsNodeDto.NodeResponse.fromEntity(node);
    }

    /**
     * 创建新节点
     */
    public VfsNodeDto.NodeResponse createNode(VfsNodeDto.CreateNodeRequest request) {
        log.info("创建节点: {}", request.getName());
        
        // 获取父节点
        VfsNode parentNode = vfsNodeRepository.findById(request.getParentId())
                .orElseThrow(() -> new RuntimeException("父节点不存在: " + request.getParentId()));
        
        // 验证父节点是目录
        if (!parentNode.isDirectory()) {
            throw new RuntimeException("父节点不是目录: " + parentNode.getPath());
        }
        
        // 构建新路径
        String newPath = parentNode.getPath().equals("/") 
                ? "/" + request.getName() 
                : parentNode.getPath() + "/" + request.getName();
        
        // 检查路径是否已存在
        if (vfsNodeRepository.existsByPath(newPath)) {
            throw new RuntimeException("路径已存在: " + newPath);
        }
        
        // 验证路径安全性
        validatePath(newPath);
        
        // 创建节点
        VfsNode.NodeType nodeType = "dir".equals(request.getType()) 
                ? VfsNode.NodeType.dir 
                : VfsNode.NodeType.file;
        
        VfsNode node = VfsNode.builder()
                .id(UUID.randomUUID().toString())
                .name(request.getName())
                .type(nodeType)
                .path(newPath)
                .parentId(request.getParentId())
                .content(request.getContent())
                .extension(request.getExtension())
                .size(request.getContent() != null ? (long) request.getContent().length() : 0L)
                .permissions("rwx")
                .build();
        
        VfsNode savedNode = vfsNodeRepository.save(node);
        log.info("节点创建成功: {}", savedNode.getPath());
        
        return VfsNodeDto.NodeResponse.fromEntity(savedNode);
    }

    /**
     * 更新节点内容
     */
    public VfsNodeDto.NodeResponse updateNode(VfsNodeDto.UpdateNodeRequest request) {
        log.info("更新节点: {}", request.getId());
        
        VfsNode node = vfsNodeRepository.findById(request.getId())
                .orElseThrow(() -> new RuntimeException("节点不存在: " + request.getId()));
        
        // 验证路径安全性
        if (request.getPath() != null) {
            validatePath(request.getPath());
        }
        
        // 更新字段
        if (request.getName() != null) {
            node.setName(request.getName());
        }
        if (request.getContent() != null) {
            node.setContent(request.getContent());
            node.setSize((long) request.getContent().length());
        }
        if (request.getPath() != null) {
            node.setPath(request.getPath());
        }
        if (request.getParentId() != null) {
            node.setParentId(request.getParentId());
        }
        
        VfsNode updatedNode = vfsNodeRepository.save(node);
        log.info("节点更新成功: {}", updatedNode.getPath());
        
        return VfsNodeDto.NodeResponse.fromEntity(updatedNode);
    }

    /**
     * 更新文件内容
     */
    public VfsNodeDto.NodeResponse updateFileContent(String id, String content) {
        log.info("更新文件内容: {}", id);
        
        VfsNode node = vfsNodeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("节点不存在: " + id));
        
        if (!node.isFile()) {
            throw new RuntimeException("节点不是文件: " + node.getPath());
        }
        
        node.setContent(content);
        node.setSize(content != null ? (long) content.length() : 0L);
        
        VfsNode updatedNode = vfsNodeRepository.save(node);
        log.info("文件内容更新成功: {}", updatedNode.getPath());
        
        return VfsNodeDto.NodeResponse.fromEntity(updatedNode);
    }

    /**
     * 删除节点
     */
    public void deleteNode(String id) {
        log.info("删除节点: {}", id);
        
        VfsNode node = vfsNodeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("节点不存在: " + id));
        
        // 如果是目录，递归删除所有子节点
        if (node.isDirectory()) {
            List<VfsNode> children = vfsNodeRepository.findByPathStartingWith(node.getPath());
            List<String> childIds = children.stream()
                    .map(VfsNode::getId)
                    .collect(Collectors.toList());
            
            if (!childIds.isEmpty()) {
                vfsNodeRepository.deleteByIds(childIds);
                log.info("删除子节点: {}", childIds.size());
            }
        }
        
        vfsNodeRepository.delete(node);
        log.info("节点删除成功: {}", node.getPath());
    }

    /**
     * 批量更新
     */
    public void batchUpdate(VfsNodeDto.BatchUpdateRequest request) {
        log.info("批量更新: {} 个更新, {} 个删除", 
                request.getUpdates() != null ? request.getUpdates().size() : 0,
                request.getDeleteIds() != null ? request.getDeleteIds().size() : 0);
        
        // 处理删除
        if (request.getDeleteIds() != null && !request.getDeleteIds().isEmpty()) {
            for (String id : request.getDeleteIds()) {
                deleteNode(id);
            }
        }
        
        // 处理更新
        if (request.getUpdates() != null) {
            for (VfsNodeDto.UpdateNodeRequest update : request.getUpdates()) {
                updateNode(update);
            }
        }
    }

    /**
     * 重命名节点
     */
    public VfsNodeDto.NodeResponse renameNode(String id, String newName) {
        log.info("重命名节点: {} -> {}", id, newName);
        
        VfsNode node = vfsNodeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("节点不存在: " + id));
        
        String oldPath = node.getPath();
        String parentPath = node.getParentPath();
        String newPath = parentPath.equals("/") 
                ? "/" + newName 
                : parentPath + "/" + newName;
        
        // 检查新路径是否已存在
        if (vfsNodeRepository.existsByPath(newPath)) {
            throw new RuntimeException("路径已存在: " + newPath);
        }
        
        // 验证路径安全性
        validatePath(newPath);
        
        // 更新节点
        node.setName(newName);
        node.setPath(newPath);
        
        // 如果是目录，更新所有子节点的路径
        if (node.isDirectory()) {
            updateChildrenPaths(oldPath, newPath);
        }
        
        VfsNode updatedNode = vfsNodeRepository.save(node);
        log.info("重命名成功: {} -> {}", oldPath, newPath);
        
        return VfsNodeDto.NodeResponse.fromEntity(updatedNode);
    }

    /**
     * 移动节点
     */
    public VfsNodeDto.NodeResponse moveNode(String id, String newParentId) {
        log.info("移动节点: {} -> {}", id, newParentId);
        
        VfsNode node = vfsNodeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("节点不存在: " + id));
        
        VfsNode newParent = vfsNodeRepository.findById(newParentId)
                .orElseThrow(() -> new RuntimeException("目标父节点不存在: " + newParentId));
        
        if (!newParent.isDirectory()) {
            throw new RuntimeException("目标父节点不是目录: " + newParent.getPath());
        }
        
        String oldPath = node.getPath();
        String newPath = newParent.getPath().equals("/") 
                ? "/" + node.getName() 
                : newParent.getPath() + "/" + node.getName();
        
        // 检查新路径是否已存在
        if (vfsNodeRepository.existsByPath(newPath)) {
            throw new RuntimeException("路径已存在: " + newPath);
        }
        
        // 验证路径安全性
        validatePath(newPath);
        
        // 更新节点
        node.setParentId(newParentId);
        node.setPath(newPath);
        
        // 如果是目录，更新所有子节点的路径
        if (node.isDirectory()) {
            updateChildrenPaths(oldPath, newPath);
        }
        
        VfsNode updatedNode = vfsNodeRepository.save(node);
        log.info("移动成功: {} -> {}", oldPath, newPath);
        
        return VfsNodeDto.NodeResponse.fromEntity(updatedNode);
    }

    /**
     * 初始化默认文件系统
     */
    public void initializeDefaultFileSystem() {
        log.info("初始化默认文件系统");
        
        // 检查是否已初始化
        if (vfsNodeRepository.existsByPath("/")) {
            log.info("文件系统已存在，跳过初始化");
            return;
        }
        
        // 创建根目录
        VfsNode root = createDirNode(null, "/", "/");
        
        // 创建系统目录
        VfsNode users = createDirNode(root.getId(), "Users", "/Users");
        VfsNode applications = createDirNode(root.getId(), "Applications", "/Applications");
        VfsNode system = createDirNode(root.getId(), "System", "/System");
        
        // 创建用户目录
        VfsNode admin = createDirNode(users.getId(), "Admin", "/Users/Admin");
        VfsNode desktop = createDirNode(admin.getId(), "Desktop", "/Users/Admin/Desktop");
        VfsNode documents = createDirNode(admin.getId(), "Documents", "/Users/Admin/Documents");
        VfsNode downloads = createDirNode(admin.getId(), "Downloads", "/Users/Admin/Downloads");
        
        // 创建示例文件
        createFileNode(desktop.getId(), "README.md", "/Users/Admin/Desktop/README.md",
                "# 欢迎使用 macOS\n\n这是一个网页版的 macOS 模拟器。", "md");
        createFileNode(desktop.getId(), "笔记.txt", "/Users/Admin/Desktop/笔记.txt",
                "今天学习了 TypeScript 和 Zustand。", "txt");
        createFileNode(documents.getId(), "项目计划.docx", "/Users/Admin/Documents/项目计划.docx",
                "", "docx");
        createFileNode(downloads.getId(), "截图.png", "/Users/Admin/Downloads/截图.png",
                "", "png");
        
        log.info("默认文件系统初始化完成");
    }

    // ========== 私有辅助方法 ==========

    /**
     * 构建树结构
     */
    private VfsNode buildTree(VfsNode node) {
        List<VfsNode> children = vfsNodeRepository.findByParentId(node.getId());
        
        if (!children.isEmpty()) {
            List<VfsNode> childTrees = children.stream()
                    .map(this::buildTree)
                    .collect(Collectors.toList());
            node.setChildren(childTrees);
        }
        
        return node;
    }

    /**
     * 验证路径安全性
     */
    private void validatePath(String path) {
        if (path == null || path.isEmpty()) {
            throw new RuntimeException("路径不能为空");
        }
        
        // 检查路径遍历攻击
        if (path.contains("..") || path.contains("~")) {
            throw new RuntimeException("非法路径: " + path);
        }
        
        // 确保路径以 / 开头
        if (!path.startsWith("/")) {
            throw new RuntimeException("路径必须以 / 开头: " + path);
        }
    }

    /**
     * 更新子节点路径
     */
    private void updateChildrenPaths(String oldParentPath, String newParentPath) {
        List<VfsNode> children = vfsNodeRepository.findByPathStartingWith(oldParentPath + "/");
        
        for (VfsNode child : children) {
            String oldChildPath = child.getPath();
            String newChildPath = oldChildPath.replaceFirst(
                    "^" + java.util.regex.Pattern.quote(oldParentPath),
                    newParentPath);
            child.setPath(newChildPath);
        }
        
        vfsNodeRepository.saveAll(children);
    }

    /**
     * 创建目录节点
     */
    private VfsNode createDirNode(String parentId, String name, String path) {
        VfsNode node = VfsNode.builder()
                .id(UUID.randomUUID().toString())
                .name(name)
                .type(VfsNode.NodeType.dir)
                .path(path)
                .parentId(parentId)
                .permissions("rwx")
                .build();
        return vfsNodeRepository.save(node);
    }

    /**
     * 创建文件节点
     */
    private VfsNode createFileNode(String parentId, String name, String path, String content, String extension) {
        VfsNode node = VfsNode.builder()
                .id(UUID.randomUUID().toString())
                .name(name)
                .type(VfsNode.NodeType.file)
                .path(path)
                .parentId(parentId)
                .content(content)
                .extension(extension)
                .size(content != null ? (long) content.length() : 0L)
                .permissions("rw-")
                .build();
        return vfsNodeRepository.save(node);
    }
}
