import { Test, TestingModule } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';
import { FilmDto, ScheduleDto } from './dto/films.dto';
import { ListResponse } from '../common/dto/list-response.dto';

jest.mock('./films.service', () => ({
  FilmsService: jest.fn(),
}));

describe('FilmsController', () => {
  let controller: FilmsController;

  const filmsServiceMock = {
    findAll: jest.fn(),
    findSchedule: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [
        {
          provide: FilmsService,
          useValue: filmsServiceMock,
        },
      ],
    }).compile();

    controller = module.get<FilmsController>(FilmsController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('returns the film list received from FilmsService', async () => {
      const response: ListResponse<FilmDto> = {
        total: 0,
        items: [],
      };

      filmsServiceMock.findAll.mockResolvedValue(response);

      await expect(controller.findAll()).resolves.toBe(response);
      expect(filmsServiceMock.findAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('findSchedule', () => {
    it('passes the film id to FilmsService and returns its schedule', async () => {
      const filmId = '11111111-1111-4111-8111-111111111111';
      const response: ListResponse<ScheduleDto> = {
        total: 0,
        items: [],
      };

      filmsServiceMock.findSchedule.mockResolvedValue(response);

      await expect(controller.findSchedule(filmId)).resolves.toBe(response);
      expect(filmsServiceMock.findSchedule).toHaveBeenCalledWith(filmId);
      expect(filmsServiceMock.findSchedule).toHaveBeenCalledTimes(1);
    });
  });
});
