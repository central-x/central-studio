findById
===

* 根据主键查询数据

```graphql
query GroupProvider($id: String) {
    identity {
        groups {
            findById(id: $id) {
                id
                parentId
                code
                name
                type
                order

                parent {
                    id
                    code
                    name
                }

                children {
                    id
                    code
                    name
                }

                creatorId
                createDate
                creator {
                    id
                    username
                    name
                }

                modifierId
                modifyDate
                modifier {
                    id
                    username
                    name
                }
            }
        }
    }
}
```

findByIds
===

* 根据主键查询数据

```graphql
query GroupProvider($ids: [String]) {
    identity {
        groups {
            findByIds(ids: $ids){
                id
                parentId
                code
                name
                type
                order

                parent {
                    id
                    code
                    name
                }

                children {
                    id
                    code
                    name
                }

                creatorId
                createDate
                creator {
                    id
                    username
                    name
                }

                modifierId
                modifyDate
                modifier {
                    id
                    username
                    name
                }
            }
        }
    }
}
```

findBy
===

* 根据条件查询数据

```graphql
query GroupProvider($limit: Long, $offset: Long, $conditions: [ConditionInput], $orders: [OrderInput]) {
    identity {
        groups {
            findBy(limit: $limit, offset: $offset, conditions: $conditions, orders: $orders) {
                id
                parentId
                code
                name
                type
                order

                parent {
                    id
                    code
                    name
                }

                children {
                    id
                    code
                    name
                }

                creatorId
                createDate
                creator {
                    id
                    username
                    name
                }

                modifierId
                modifyDate
                modifier {
                    id
                    username
                    name
                }
            }
        }
    }
}
```

pageBy
===

* 分页查询数据

```graphql
query GroupProvider($pageIndex: Long, $pageSize: Long, $conditions: [ConditionInput], $orders: [OrderInput]) {
    identity {
        groups {
            pageBy(pageIndex: $pageIndex, pageSize: $pageSize, conditions: $conditions, orders: $orders){
                pager {
                    pageIndex
                    pageSize
                    pageCount
                    itemCount
                }
                data {
                    ... on IdentityGroup {
                        id
                        parentId
                        code
                        name
                        type
                        order

                        parent {
                            id
                            code
                            name
                        }

                        children {
                            id
                            code
                            name
                        }

                        creatorId
                        createDate
                        creator {
                            id
                            username
                            name
                        }

                        modifierId
                        modifyDate
                        modifier {
                            id
                            username
                            name
                        }
                    }
                }
            }
        }
    }
}
```

countBy
===

* 查询符合条件的数据数量

```graphql
query GroupProvider($conditions: [ConditionInput]) {
    identity {
        groups {
            countBy(conditions: $conditions)
        }
    }
}
```

insert
===

* 保存数据

```graphql
mutation GroupProvider($input: IdentityGroupInput, $operator: String) {
    identity {
        groups {
            insert(input: $input, operator: $operator) {
                id
                parentId
                code
                name
                type
                order

                parent {
                    id
                    code
                    name
                }

                children {
                    id
                    code
                    name
                }

                creatorId
                createDate
                creator {
                    id
                    username
                    name
                }

                modifierId
                modifyDate
                modifier {
                    id
                    username
                    name
                }
            }
        }
    }
}
```

insertBatch
===

* 批量保存数据

```graphql
mutation GroupProvider($inputs: [IdentityGroupInput], $operator: String) {
    identity {
        groups {
            insertBatch(inputs: $inputs, operator: $operator) {
                id
                parentId
                code
                name
                type
                order

                parent {
                    id
                    code
                    name
                }

                children {
                    id
                    code
                    name
                }

                creatorId
                createDate
                creator {
                    id
                    username
                    name
                }

                modifierId
                modifyDate
                modifier {
                    id
                    username
                    name
                }
            }
        }
    }
}
```

update
===

* 更新数据

```graphql
mutation GroupProvider($input: IdentityGroupInput, $operator: String) {
    identity {
        groups {
            update(input: $input, operator: $operator) {
                id
                parentId
                code
                name
                type
                order

                parent {
                    id
                    code
                    name
                }

                children {
                    id
                    code
                    name
                }

                creatorId
                createDate
                creator {
                    id
                    username
                    name
                }

                modifierId
                modifyDate
                modifier {
                    id
                    username
                    name
                }
            }
        }
    }
}
```

updateBatch
===

* 批量更新数据

```graphql
mutation GroupProvider($inputs: [IdentityGroupInput], $operator: String) {
    identity {
        groups {
            updateBatch(inputs: $inputs, operator: $operator) {
                id
                parentId
                code
                name
                type
                order

                parent {
                    id
                    code
                    name
                }

                children {
                    id
                    code
                    name
                }

                creatorId
                createDate
                creator {
                    id
                    username
                    name
                }

                modifierId
                modifyDate
                modifier {
                    id
                    username
                    name
                }
            }
        }
    }
}
```

deleteByIds
===

* 删除数据

```graphql
mutation GroupProvider($ids: [String]) {
    identity {
        groups {
            deleteByIds(ids: $ids)
        }
    }
}
```

deleteBy
===

* 删除数据

```graphql
mutation GroupProvider($conditions: [ConditionInput]) {
    identity {
        groups {
            deleteBy(conditions: $conditions)
        }
    }
}
```
