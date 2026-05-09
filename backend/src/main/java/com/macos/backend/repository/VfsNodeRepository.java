package com.macos.backend.repository;

import com.macos.backend.entity.VfsNode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * VFS 节点 Repository 接口
 */
@Repository
public interface VfsNodeRepository extends JpaRepository<VfsNode, String> {

    /**
     * 根据父节点 ID 查找子节点
     */
    List<VfsNode> findByParentId(String parentId);

    /**
     * 根据路径查找节点
     */
    Optional<VfsNode> findByPath(String path);

    /**
     * 根据父节点 ID 和名称查找节点
     */
    Optional<VfsNode> findByParentIdAndName(String parentId, String name);

    /**
     * 查找所有根节点（parent_id 为 null）
     */
    List<VfsNode> findByParentIdIsNull();

    /**
     * 根据路径前缀查找所有子节点（用于删除目录时级联删除）
     */
    @Query("SELECT n FROM VfsNode n WHERE n.path LIKE CONCAT(:pathPrefix, '%')")
    List<VfsNode> findByPathStartingWith(@Param("pathPrefix") String pathPrefix);

    /**
     * 根据节点类型查找节点
     */
    List<VfsNode> findByType(VfsNode.NodeType type);

    /**
     * 根据父节点 ID 和类型查找节点
     */
    List<VfsNode> findByParentIdAndType(String parentId, VfsNode.NodeType type);

    /**
     * 检查路径是否存在
     */
    boolean existsByPath(String path);

    /**
     * 更新节点内容
     */
    @Modifying
    @Query("UPDATE VfsNode n SET n.content = :content, n.size = :size WHERE n.id = :id")
    int updateContentById(@Param("id") String id, @Param("content") String content, @Param("size") Long size);

    /**
     * 更新节点名称和路径
     */
    @Modifying
    @Query("UPDATE VfsNode n SET n.name = :name, n.path = :path WHERE n.id = :id")
    int updateNameAndPathById(@Param("id") String id, @Param("name") String name, @Param("path") String path);

    /**
     * 批量删除节点
     */
    @Modifying
    @Query("DELETE FROM VfsNode n WHERE n.id IN :ids")
    int deleteByIds(@Param("ids") List<String> ids);

    /**
     * 统计子节点数量
     */
    long countByParentId(String parentId);

    /**
     * 查找指定路径下的所有文件（非目录）
     */
    @Query("SELECT n FROM VfsNode n WHERE n.path LIKE CONCAT(:pathPrefix, '%') AND n.type = 'file'")
    List<VfsNode> findFilesUnderPath(@Param("pathPrefix") String pathPrefix);
}
