import { worker } from '../../msw/browser';

before(() => {
  worker.start();
});
