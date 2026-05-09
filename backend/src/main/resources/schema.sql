-- 创建数据库
CREATE DATABASE IF NOT EXISTS macos_vfs DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE macos_vfs;

-- 创建文件节点表
CREATE TABLE IF NOT EXISTS vfs_node (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type ENUM('file', 'dir') NOT NULL,
    path VARCHAR(1024) NOT NULL,
    parent_id VARCHAR(36),
    content LONGTEXT,
    extension VARCHAR(50),
    icon VARCHAR(255),
    size BIGINT DEFAULT 0,
    permissions VARCHAR(50) DEFAULT 'rwx',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- 索引
    INDEX idx_parent_id (parent_id),
    INDEX idx_path (path(255)),
    INDEX idx_type (type),
    
    -- 外键约束
    CONSTRAINT fk_parent FOREIGN KEY (parent_id) REFERENCES vfs_node(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建用户表（可选，用于多用户支持）
CREATE TABLE IF NOT EXISTS vfs_user (
    id VARCHAR(36) PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    root_path VARCHAR(255) NOT NULL DEFAULT '/',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入默认用户
INSERT INTO vfs_user (id, username, root_path) VALUES 
('admin-001', 'Admin', '/Users/Admin')
ON DUPLICATE KEY UPDATE root_path = VALUES(root_path);

-- 插入根目录
INSERT INTO vfs_node (id, name, type, path, parent_id) VALUES 
('root', '/', 'dir', '/', NULL)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 插入用户目录
INSERT INTO vfs_node (id, name, type, path, parent_id) VALUES 
('users', 'Users', 'dir', '/Users', 'root'),
('admin', 'Admin', 'dir', '/Users/Admin', 'users'),
('desktop', 'Desktop', 'dir', '/Users/Admin/Desktop', 'admin'),
('documents', 'Documents', 'dir', '/Users/Admin/Documents', 'admin'),
('downloads', 'Downloads', 'dir', '/Users/Admin/Downloads', 'admin'),
('applications', 'Applications', 'dir', '/Applications', 'root'),
('system', 'System', 'dir', '/System', 'root')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 插入示例文件
INSERT INTO vfs_node (id, name, type, path, parent_id, content, extension, size) VALUES 
('readme', 'README.md', 'file', '/Users/Admin/Desktop/README.md', 'desktop', '# 欢迎使用 macOS\n\n这是一个网页版的 macOS 模拟器。', 'md', 50),
('notes', '笔记.txt', 'file', '/Users/Admin/Desktop/笔记.txt', 'desktop', '今天学习了 TypeScript 和 Zustand。', 'txt', 30),
('project', '项目计划.docx', 'file', '/Users/Admin/Documents/项目计划.docx', 'documents', '', 'docx', 0),
('screenshot', '截图.png', 'file', '/Users/Admin/Downloads/截图.png', 'downloads', '', 'png', 0)
ON DUPLICATE KEY UPDATE content = VALUES(content);
