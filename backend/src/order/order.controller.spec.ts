import { Test, TestingModule } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { CreateOrderDto, OrderResultDto } from './dto/order.dto';
import { ListResponse } from '../common/dto/list-response.dto';

jest.mock('./order.service', () => ({
  OrderService: jest.fn(),
}));

describe('OrderController', () => {
  let controller: OrderController;

  const orderServiceMock = {
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [
        {
          provide: OrderService,
          useValue: orderServiceMock,
        },
      ],
    }).compile();

    controller = module.get<OrderController>(OrderController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('passes the order to OrderService and returns its result', async () => {
      const order: CreateOrderDto = {
        email: 'viewer@example.com',
        phone: '+7 (999) 123-45-67',
        tickets: [
          {
            film: '11111111-1111-4111-8111-111111111111',
            session: '22222222-2222-4222-8222-222222222222',
            daytime: '2026-12-10T18:00:00.000Z',
            row: 2,
            seat: 5,
            price: 350,
          },
        ],
      };

      const response: ListResponse<OrderResultDto> = {
        total: 1,
        items: [
          {
            id: '33333333-3333-4333-8333-333333333333',
            ...order.tickets[0],
          },
        ],
      };

      orderServiceMock.create.mockResolvedValue(response);

      await expect(controller.create(order)).resolves.toBe(response);
      expect(orderServiceMock.create).toHaveBeenCalledWith(order);
      expect(orderServiceMock.create).toHaveBeenCalledTimes(1);
    });
  });
});
