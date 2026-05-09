package com.macos.backend.dto;

import com.macos.backend.entity.VfsNode;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

/**
 * VFS 节点 DTO（数据传输对象）
 */
public class VfsNodeDto {

    /**
     * 节点响应 DTO
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class NodeResponse {
        private String id;
        private String name;
        private String type;
        private String path;
        private String parentId;
        private String content;
        private String extension;
        private String icon;
        private Long size;
        private String permissions;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
        private List<NodeResponse> children;

        /**
         * 从实体转换为 DTO
         */
        public static NodeResponse fromEntity(VfsNode node) {
            return NodeResponse.builder()
                    .id(node.getId())
                    .name(node.getName())
                    .type(node.getType().name())
                    .path(node.getPath())
                    .parentId(node.getParentId())
                    .content(node.getContent())
                    .extension(node.getExtension())
                    .icon(node.getIcon())
                    .size(node.getSize())
                    .permissions(node.getPermissions())
                    .createdAt(node.getCreatedAt())
                    .updatedAt(node.getUpdatedAt())
                    .build();
        }

        /**
         * 从实体树转换为 DTO 树（递归）
         */
        public static NodeResponse fromEntityTree(VfsNode node) {
            NodeResponse response = fromEntity(node);
            if (node.getChildren() != null) {
                List<NodeResponse> childResponses = node.getChildren().stream()
                        .map(NodeResponse::fromEntityTree)
                        .toList();
                response.setChildren(childResponses);
            }
            return response;
        }
    }

    /**
     * 创建节点请求 DTO
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CreateNodeRequest {
        private String name;
        private String type; // "file" 或 "dir"
        private String parentId;
        private String content;
        private String extension;
    }

    /**
     * 更新节点请求 DTO
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UpdateNodeRequest {
        private String id;
        private String name;
        private String content;
        private String path;
        private String parentId;
    }

    /**
     * 批量更新请求 DTO
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BatchUpdateRequest {
        private List<UpdateNodeRequest> updates;
        private List<String> deleteIds;
    }

    /**
     * API 响应 DTO
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ApiResponse<T> {
        private boolean success;
        private String message;
        private T data;

        public static <T> ApiResponse<T> success(T data) {
            return ApiResponse.<T>builder()
                    .success(true)
                    .message("操作成功")
                    .data(data)
                    .build();
        }

        public static <T> ApiResponse<T> success(String message, T data) {
            return ApiResponse.<T>builder()
                    .success(true)
                    .message(message)
                    .data(data)
                    .build();
        }

        public static <T> ApiResponse<T> error(String message) {
            return ApiResponse.<T>builder()
                    .success(false)
                    .message(message)
                    .build();
        }
    }
}
