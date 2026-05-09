package com.macos.backend.controller;

import com.macos.backend.dto.VfsNodeDto;
import com.macos.backend.service.VfsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * VFS 控制器
 * 提供文件系统 API 接口
 */
@RestController
@RequestMapping("/api/fs")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:45678", "http://localhost:5173", "http://localhost:3000"})
public class VfsController {

    private final VfsService vfsService;

    /**
     * GET /api/fs/tree
     * 获取整个文件系统树
     */
    @GetMapping("/tree")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> getFileSystemTree() {
        log.info("GET /api/fs/tree - 获取文件系统树");
        
        try {
            VfsNodeDto.NodeResponse tree = vfsService.getFileSystemTree();
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success(tree));
        } catch (Exception e) {
            log.error("获取文件系统树失败", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(VfsNodeDto.ApiResponse.error("获取文件系统树失败: " + e.getMessage()));
        }
    }

    /**
     * GET /api/fs/node?path={path}
     * 根据路径获取节点
     */
    @GetMapping("/node")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> getNodeByPath(
            @RequestParam String path) {
        log.info("GET /api/fs/node?path={} - 获取节点", path);
        
        try {
            VfsNodeDto.NodeResponse node = vfsService.getNodeByPath(path);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success(node));
        } catch (Exception e) {
            log.error("获取节点失败: {}", path, e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(VfsNodeDto.ApiResponse.error("获取节点失败: " + e.getMessage()));
        }
    }

    /**
     * GET /api/fs/node/{id}
     * 根据 ID 获取节点
     */
    @GetMapping("/node/{id}")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> getNodeById(
            @PathVariable String id) {
        log.info("GET /api/fs/node/{} - 获取节点", id);
        
        try {
            VfsNodeDto.NodeResponse node = vfsService.getNodeById(id);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success(node));
        } catch (Exception e) {
            log.error("获取节点失败: {}", id, e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(VfsNodeDto.ApiResponse.error("获取节点失败: " + e.getMessage()));
        }
    }

    /**
     * POST /api/fs/node
     * 创建新节点
     */
    @PostMapping("/node")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> createNode(
            @RequestBody VfsNodeDto.CreateNodeRequest request) {
        log.info("POST /api/fs/node - 创建节点: {}", request.getName());
        
        try {
            VfsNodeDto.NodeResponse node = vfsService.createNode(request);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(VfsNodeDto.ApiResponse.success("节点创建成功", node));
        } catch (Exception e) {
            log.error("创建节点失败: {}", request.getName(), e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("创建节点失败: " + e.getMessage()));
        }
    }

    /**
     * PUT /api/fs/node/{id}
     * 更新节点
     */
    @PutMapping("/node/{id}")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> updateNode(
            @PathVariable String id,
            @RequestBody VfsNodeDto.UpdateNodeRequest request) {
        log.info("PUT /api/fs/node/{} - 更新节点", id);
        
        try {
            request.setId(id);
            VfsNodeDto.NodeResponse node = vfsService.updateNode(request);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("节点更新成功", node));
        } catch (Exception e) {
            log.error("更新节点失败: {}", id, e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("更新节点失败: " + e.getMessage()));
        }
    }

    /**
     * PUT /api/fs/node/{id}/content
     * 更新文件内容
     */
    @PutMapping("/node/{id}/content")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> updateFileContent(
            @PathVariable String id,
            @RequestBody String content) {
        log.info("PUT /api/fs/node/{}/content - 更新文件内容", id);
        
        try {
            VfsNodeDto.NodeResponse node = vfsService.updateFileContent(id, content);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("文件内容更新成功", node));
        } catch (Exception e) {
            log.error("更新文件内容失败: {}", id, e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("更新文件内容失败: " + e.getMessage()));
        }
    }

    /**
     * DELETE /api/fs/node/{id}
     * 删除节点
     */
    @DeleteMapping("/node/{id}")
    public ResponseEntity<VfsNodeDto.ApiResponse<Void>> deleteNode(@PathVariable String id) {
        log.info("DELETE /api/fs/node/{} - 删除节点", id);
        
        try {
            vfsService.deleteNode(id);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("节点删除成功", null));
        } catch (Exception e) {
            log.error("删除节点失败: {}", id, e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("删除节点失败: " + e.getMessage()));
        }
    }

    /**
     * POST /api/fs/batch
     * 批量更新
     */
    @PostMapping("/batch")
    public ResponseEntity<VfsNodeDto.ApiResponse<Void>> batchUpdate(
            @RequestBody VfsNodeDto.BatchUpdateRequest request) {
        log.info("POST /api/fs/batch - 批量更新");
        
        try {
            vfsService.batchUpdate(request);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("批量更新成功", null));
        } catch (Exception e) {
            log.error("批量更新失败", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("批量更新失败: " + e.getMessage()));
        }
    }

    /**
     * POST /api/fs/update
     * 前端同步接口（兼容旧接口）
     */
    @PostMapping("/update")
    public ResponseEntity<VfsNodeDto.ApiResponse<Void>> update(
            @RequestBody VfsNodeDto.BatchUpdateRequest request) {
        log.info("POST /api/fs/update - 同步更新");
        
        try {
            vfsService.batchUpdate(request);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("同步更新成功", null));
        } catch (Exception e) {
            log.error("同步更新失败", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("同步更新失败: " + e.getMessage()));
        }
    }

    /**
     * POST /api/fs/rename/{id}
     * 重命名节点
     */
    @PostMapping("/rename/{id}")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> renameNode(
            @PathVariable String id,
            @RequestParam String newName) {
        log.info("POST /api/fs/rename/{} - 重命名节点: {}", id, newName);
        
        try {
            VfsNodeDto.NodeResponse node = vfsService.renameNode(id, newName);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("重命名成功", node));
        } catch (Exception e) {
            log.error("重命名失败: {}", id, e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("重命名失败: " + e.getMessage()));
        }
    }

    /**
     * POST /api/fs/move/{id}
     * 移动节点
     */
    @PostMapping("/move/{id}")
    public ResponseEntity<VfsNodeDto.ApiResponse<VfsNodeDto.NodeResponse>> moveNode(
            @PathVariable String id,
            @RequestParam String newParentId) {
        log.info("POST /api/fs/move/{} - 移动节点到: {}", id, newParentId);
        
        try {
            VfsNodeDto.NodeResponse node = vfsService.moveNode(id, newParentId);
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("移动成功", node));
        } catch (Exception e) {
            log.error("移动失败: {}", id, e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(VfsNodeDto.ApiResponse.error("移动失败: " + e.getMessage()));
        }
    }

    /**
     * POST /api/fs/initialize
     * 初始化默认文件系统
     */
    @PostMapping("/initialize")
    public ResponseEntity<VfsNodeDto.ApiResponse<Void>> initializeFileSystem() {
        log.info("POST /api/fs/initialize - 初始化文件系统");
        
        try {
            vfsService.initializeDefaultFileSystem();
            return ResponseEntity.ok(VfsNodeDto.ApiResponse.success("文件系统初始化成功", null));
        } catch (Exception e) {
            log.error("初始化文件系统失败", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(VfsNodeDto.ApiResponse.error("初始化文件系统失败: " + e.getMessage()));
        }
    }
}
