import { JsonLogger } from './json.logger';

describe('JsonLogger', () => {
  let logger: JsonLogger;

  beforeEach(() => {
    logger = new JsonLogger();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('formatMessage', () => {
    it('formats a message as JSON with level and optional parameters', () => {
      const output = logger.formatMessage(
        'log',
        'Application started',
        'NestFactory',
      );

      expect(JSON.parse(output)).toEqual({
        level: 'log',
        message: 'Application started',
        optionalParams: ['NestFactory'],
      });
    });
  });

  describe('logging methods', () => {
    it.each([
      ['log', 'log'],
      ['error', 'error'],
      ['warn', 'warn'],
      ['debug', 'debug'],
      ['verbose', 'log'],
    ] as const)('%s() writes JSON to console.%s', (method, consoleMethod) => {
      const spy = jest
        .spyOn(console, consoleMethod)
        .mockImplementation(() => undefined);

      logger[method]('Test message', 'TestContext');

      expect(spy).toHaveBeenCalledTimes(1);

      const output = spy.mock.calls[0][0] as string;

      expect(JSON.parse(output)).toEqual({
        level: method,
        message: 'Test message',
        optionalParams: ['TestContext'],
      });
    });
  });
});
