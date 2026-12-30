import { Router } from 'express';
import { authRouter } from './auth.routes';
import { categoryRouter } from './category.routes';
import { healthRouter } from './health.routes';
import { inventoryRouter } from './inventory.routes';
import { menuItemRouter } from './menuItem.routes';
import { orderRouter } from './order.routes';
import { outletRouter } from './outlet.routes';
import { staffRouter } from './staff.routes';

export const apiV1Router = Router();

apiV1Router.use('/health', healthRouter);
apiV1Router.use('/auth', authRouter);
apiV1Router.use('/outlet', outletRouter);
apiV1Router.use('/staff', staffRouter);
apiV1Router.use('/categories', categoryRouter);
apiV1Router.use('/menu-items', menuItemRouter);
apiV1Router.use('/orders', orderRouter);
apiV1Router.use('/inventory', inventoryRouter);
