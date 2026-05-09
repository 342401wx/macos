package com.macos.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 虚拟文件系统节点实体类
 */
@Entity
@Table(name = "vfs_node")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VfsNode {

    @Id
    @Column(name = "id", length = 36)
    private String id;

    @Column(name = "name", nullable = false, length = 255)
    private String name;

    @Column(name = "type", nullable = false)
    @Enumerated(EnumType.STRING)
    private NodeType type;

    @Column(name = "path", nullable = false, length = 1024)
    private String path;

    @Column(name = "parent_id", length = 36)
    private String parentId;

    @Column(name = "content", columnDefinition = "LONGTEXT")
    private String content;

    @Column(name = "extension", length = 50)
    private String extension;

    @Column(name = "icon", length = 255)
    private String icon;

    @Column(name = "size")
    private Long size;

    @Column(name = "permissions", length = 50)
    private String permissions;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // 子节点关系（不持久化到数据库，用于构建树结构）
    @Transient
    private List<VfsNode> children = new ArrayList<>();

    /**
     * 节点类型枚举
     */
    public enum NodeType {
        file,
        dir
    }

    /**
     * 判断是否为目录
     */
    public boolean isDirectory() {
        return this.type == NodeType.dir;
    }

    /**
     * 判断是否为文件
     */
    public boolean isFile() {
        return this.type == NodeType.file;
    }

    /**
     * 获取父路径
     */
    public String getParentPath() {
        if (path == null || path.equals("/")) {
            return null;
        }
        int lastSlash = path.lastIndexOf('/');
        if (lastSlash <= 0) {
            return "/";
        }
        return path.substring(0, lastSlash);
    }

    /**
     * 获取完整路径（用于验证）
     */
    public boolean isUnderRoot(String rootPath) {
        return this.path != null && this.path.startsWith(rootPath);
    }
}
