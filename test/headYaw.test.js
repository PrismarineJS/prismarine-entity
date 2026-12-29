const test = require('node:test')
const assert = require('node:assert/strict')
const EntityLoader = require('../index')

test('Entity initializes headYaw to 0 and preserves updates', () => {
  const Entity = EntityLoader('1.20.4')
  const entity = new Entity(42)
  assert.equal(entity.yaw, 0)
  assert.equal(entity.pitch, 0)
  assert.equal(entity.headYaw, 0)

  entity.headYaw = Math.PI / 2
  assert.equal(entity.headYaw, Math.PI / 2)
})
