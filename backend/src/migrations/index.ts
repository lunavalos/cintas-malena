import * as migration_20261221_214149_initial from './20261221_214149_initial';

export const migrations = [
  {
    up: migration_20261221_214149_initial.up,
    down: migration_20261221_214149_initial.down,
    name: '20261221_214149_initial'
  },
];
