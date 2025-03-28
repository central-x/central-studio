findById
===

* 根据主键查询数据

```graphql
query AccountProvider($id: String) {
    identity {
        accounts {
            findById(id: $id) {
                id
                username
                email
                mobile
                name
                location
                website
                avatar
                admin
                supervisor
                enabled
                deleted

                profile {
                    wallpaper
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
query AccountProvider($ids: [String]) {
    identity {
        accounts {
            findByIds(ids: $ids){
                id
                username
                email
                mobile
                name
                location
                website
                avatar
                admin
                supervisor
                enabled
                deleted

                profile {
                    wallpaper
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
query AccountProvider($limit: Long, $offset: Long, $conditions: [ConditionInput], $orders: [OrderInput]) {
    identity {
        accounts {
            findBy(limit: $limit, offset: $offset, conditions: $conditions, orders: $orders) {
                id
                username
                email
                mobile
                name
                location
                website
                avatar
                admin
                supervisor
                enabled
                deleted

                profile {
                    wallpaper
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
query AccountProvider($pageIndex: Long, $pageSize: Long, $conditions: [ConditionInput], $orders: [OrderInput]) {
    identity {
        accounts {
            pageBy(pageIndex: $pageIndex, pageSize: $pageSize, conditions: $conditions, orders: $orders){
                pager {
                    pageIndex
                    pageSize
                    pageCount
                    itemCount
                }
                data {
                    ... on IdentityAccount {
                        id
                        username
                        email
                        mobile
                        name
                        location
                        website
                        avatar
                        admin
                        supervisor
                        enabled
                        deleted

                        profile {
                            wallpaper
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
query AccountProvider($conditions: [ConditionInput]) {
    identity {
        accounts {
            countBy(conditions: $conditions)
        }
    }
}
```

insert
===

* 保存数据

```graphql
mutation AccountProvider($input: IdentityAccountInput, $operator: String) {
    identity {
        accounts {
            insert(input: $input, operator: $operator) {
                id
                username
                email
                mobile
                name
                location
                website
                avatar
                admin
                supervisor
                enabled
                deleted

                profile {
                    wallpaper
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
mutation AccountProvider($inputs: [IdentityAccountInput], $operator: String) {
    identity {
        accounts {
            insertBatch(inputs: $inputs, operator: $operator) {
                id
                username
                email
                mobile
                name
                location
                website
                avatar
                admin
                supervisor
                enabled
                deleted

                profile {
                    wallpaper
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
mutation AccountProvider($input: IdentityAccountInput, $operator: String) {
    identity {
        accounts {
            update(input: $input, operator: $operator) {
                id
                username
                email
                mobile
                name
                location
                website
                avatar
                admin
                supervisor
                enabled
                deleted

                profile {
                    wallpaper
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
mutation AccountProvider($inputs: [IdentityAccountInput], $operator: String) {
    identity {
        accounts {
            updateBatch(inputs: $inputs, operator: $operator) {
                id
                username
                email
                mobile
                name
                location
                website
                avatar
                admin
                supervisor
                enabled
                deleted

                profile {
                    wallpaper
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
mutation AccountProvider($ids: [String]) {
    identity {
        accounts {
            deleteByIds(ids: $ids)
        }
    }
}
```

deleteBy
===

* 删除数据

```graphql
mutation AccountProvider($conditions: [ConditionInput]) {
    identity {
        accounts {
            deleteBy(conditions: $conditions)
        }
    }
}
```