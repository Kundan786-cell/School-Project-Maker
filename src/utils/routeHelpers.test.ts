import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProjectDetailPath,
  formatProjectIdToTitle,
  isNavLinkActive,
} from './routeHelpers';

test('buildProjectDetailPath formats valid IDs and encodes special characters', () => {
  assert.equal(buildProjectDetailPath('solar-water-purifier'), '/projects/solar-water-purifier');
  assert.equal(buildProjectDetailPath('  wave tank  '), '/projects/wave%20tank');
  assert.equal(buildProjectDetailPath(''), '/projects');
  assert.equal(buildProjectDetailPath('   '), '/projects');
});

test('formatProjectIdToTitle converts slugs to readable title case', () => {
  assert.equal(formatProjectIdToTitle('solar-water-purifier'), 'Solar Water Purifier');
  assert.equal(formatProjectIdToTitle('newton_cradle_model'), 'Newton Cradle Model');
  assert.equal(formatProjectIdToTitle('simple%20pendulum'), 'Simple Pendulum');
  assert.equal(formatProjectIdToTitle(undefined), 'Untitled Project');
  assert.equal(formatProjectIdToTitle('   '), 'Untitled Project');
});

test('isNavLinkActive highlights matching routes and nested project detail routes', () => {
  assert.equal(isNavLinkActive('/', '/'), true);
  assert.equal(isNavLinkActive('/projects', '/'), false);
  assert.equal(isNavLinkActive('/projects', '/projects'), true);
  assert.equal(isNavLinkActive('/projects/solar-water-purifier', '/projects'), true);
  assert.equal(isNavLinkActive('/create-project', '/projects'), false);
  assert.equal(isNavLinkActive('/about', '/about'), true);
  assert.equal(isNavLinkActive('/contact', '/contact'), true);
});
