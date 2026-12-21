const assert = require('node:assert/strict')
const { test } = require('node:test')
const EntityLoader = require('../index')

test('getCustomName returns null for null, empty, or false metadata across versions', () => {
  for (const version of ['1.12.2', '1.16.5', '1.20.4', '1.21.4']) {
    const Entity = EntityLoader(version)
    const entity = new Entity(1)
    assert.equal(entity.getCustomName(), null)

    entity.metadata[2] = null
    assert.equal(entity.getCustomName(), null)

    entity.metadata[2] = ''
    assert.equal(entity.getCustomName(), null)

    entity.metadata[2] = false
    assert.equal(entity.getCustomName(), null)
  }

  const Entity116 = EntityLoader('1.16.5')
  const named = new Entity116(2)
  named.metadata[2] = JSON.stringify({ text: 'Guard' })
  assert.equal(named.getCustomName().toString(), 'Guard')
})

test('getDroppedItem returns null when item stack metadata has not arrived yet', () => {
  for (const version of ['1.12.2', '1.16.5', '1.20.4', '1.21.4']) {
    const Entity = EntityLoader(version)
    const itemEntity = new Entity(7)
    itemEntity.name = 'item'
    assert.equal(itemEntity.getDroppedItem(), null)
  }
})
