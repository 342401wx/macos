# macOS 后端服务

基于 Java Spring Boot 的后端服务，用于数据持久化。

## 技术栈

- **Java**: 17
- **Spring Boot**: 3.2.0
- **Spring Data JPA**: 数据持久化
- **MySQL**: 数据库
- **Lombok**: 简化代码

## 项目结构

```
backend/
├── src/main/java/com/macos/backend/
│   ├── MacOSBackendApplication.java  # 主应用程序
│   ├── config/                       # 配置类
│   │   ├── CorsConfig.java          # CORS 配置
│   │   └── GlobalExceptionHandler.java  # 全局异常处理
│   ├── controller/                   # 控制器
│   │   └── VfsController.java       # VFS API 控制器
│   ├── dto/                          # 数据传输对象
│   │   └── VfsNodeDto.java          # VFS 节点 DTO
│   ├── entity/                       # 实体类
│   │   └── VfsNode.java             # VFS 节点实体
│   ├── repository/                   # 仓库层
│   │   └── VfsNodeRepository.java   # VFS 节点仓库
│   └── service/                      # 服务层
│       └── VfsService.java          # VFS 服务
├── src/main/resources/
│   ├── application.properties       # 应用配置
│   └── schema.sql                   # 数据库初始化脚本
└── pom.xml                          # Maven 配置
```

## 快速开始

### 1. 安装依赖

确保已安装：
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### 2. 配置数据库

创建 MySQL 数据库：

```sql
CREATE DATABASE macos_vfs DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

修改 `src/main/resources/application.properties`：

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/macos_vfs?useSSL=false&serverTimezone=Asia/Shanghai
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. 运行应用

```bash
# 使用 Maven 运行
mvn spring-boot:run

# 或者打包后运行
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### 4. 初始化数据

应用启动后，调用初始化接口：

```bash
curl -X POST http://localhost:8080/api/fs/initialize
```

## API 接口

### 文件系统操作

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | `/api/fs/tree` | 获取整个文件系统树 |
| GET | `/api/fs/node?path={path}` | 根据路径获取节点 |
| GET | `/api/fs/node/{id}` | 根据 ID 获取节点 |
| POST | `/api/fs/node` | 创建新节点 |
| PUT | `/api/fs/node/{id}` | 更新节点 |
| PUT | `/api/fs/node/{id}/content` | 更新文件内容 |
| DELETE | `/api/fs/node/{id}` | 删除节点 |
| POST | `/api/fs/batch` | 批量更新 |
| POST | `/api/fs/update` | 同步更新（兼容旧接口） |
| POST | `/api/fs/rename/{id}` | 重命名节点 |
| POST | `/api/fs/move/{id}` | 移动节点 |
| POST | `/api/fs/initialize` | 初始化默认文件系统 |

### 请求示例

#### 获取文件系统树

```bash
curl http://localhost:8080/api/fs/tree
```

#### 创建文件

```bash
curl -X POST http://localhost:8080/api/fs/node \
  -H "Content-Type: application/json" \
  -d '{
    "name": "test.txt",
    "type": "file",
    "parentId": "desktop",
    "content": "Hello, World!",
    "extension": "txt"
  }'
```

#### 更新文件内容

```bash
curl -X PUT http://localhost:8080/api/fs/node/{id}/content \
  -H "Content-Type: application/json" \
  -d '"New content"'
```

#### 删除节点

```bash
curl -X DELETE http://localhost:8080/api/fs/node/{id}
```

## 数据库设计

### vfs_node 表

| 字段 | 类型 | 描述 |
|------|------|------|
| id | VARCHAR(36) | 主键 |
| name | VARCHAR(255) | 节点名称 |
| type | ENUM('file', 'dir') | 节点类型 |
| path | VARCHAR(1024) | 完整路径 |
| parent_id | VARCHAR(36) | 父节点 ID |
| content | LONGTEXT | 文件内容 |
| extension | VARCHAR(50) | 文件扩展名 |
| icon | VARCHAR(255) | 图标 |
| size | BIGINT | 文件大小 |
| permissions | VARCHAR(50) | 权限 |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

## 安全性

### 路径验证

- 路径必须以 `/` 开头
- 禁止路径遍历攻击（`..`、`~`）
- 所有操作限制在虚拟用户根目录下

### CORS 配置

默认允许的来源：
- http://localhost:45678（前端开发服务器）
- http://localhost:5173
- http://localhost:3000

可在 `application.properties` 中修改：

```properties
cors.allowed-origins=http://localhost:45678,http://localhost:5173
```

## 部署

### 打包

```bash
mvn clean package -DskipTests
```

### 运行

```bash
java -jar target/backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

### Docker 部署

```dockerfile
FROM openjdk:17-slim
WORKDIR /app
COPY target/backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

## 开发说明

### 添加新实体

1. 在 `entity` 包中创建实体类
2. 在 `repository` 包中创建仓库接口
3. 在 `service` 包中创建服务类
4. 在 `controller` 包中创建控制器

### 数据库迁移

使用 JPA 的 `ddl-auto=update` 自动更新表结构。

生产环境建议使用 Flyway 或 Liquibase 进行数据库迁移。

## 故障排除

### 数据库连接失败

检查：
1. MySQL 服务是否启动
2. 数据库用户名密码是否正确
3. 数据库是否已创建

### CORS 错误

检查：
1. `cors.allowed-origins` 配置是否正确
2. 前端请求的 Origin 是否在允许列表中

## 许可证

MIT
