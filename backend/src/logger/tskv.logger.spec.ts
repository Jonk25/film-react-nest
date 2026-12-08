import { TskvLogger } from './tskv.logger';

describe('TskvLogger', () => {
  let logger: TskvLogger;

  beforeEach(() => {
    logger = new TskvLogger();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('formatMessage', () => {
    it('formats a message as a TSKV record', () => {
      const output = logger.formatMessage('log', 'Application started');

      expect(output).toBe('tskv\tlevel=log\tmessage=Application started');
    });

    it('serializes optional parameters', () => {
      const output = logger.formatMessage('error', 'Request failed', {
        status: 500,
      });

      expect(output).toBe(
        'tskv\tlevel=error\tmessage=Request failed\t' +
          'params=[{"status":500}]',
      );
    });

    it('escapes tabs and line breaks inside a message', () => {
      const output = logger.formatMessage(
        'warn',
        'first line\nsecond line\tend',
      );

      expect(output).toBe(
        'tskv\tlevel=warn\t' + 'message=first line\\nsecond line\\tend',
      );
    });
  });

  describe('logging methods', () => {
    it.each([
      ['log', 'log'],
      ['error', 'error'],
      ['warn', 'warn'],
      ['debug', 'debug'],
      ['verbose', 'log'],
    ] as const)(
      '%s() writes a TSKV record to console.%s',
      (method, consoleMethod) => {
        const spy = jest
          .spyOn(console, consoleMethod)
          .mockImplementation(() => undefined);

        logger[method]('Test message', 'TestContext');

        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy).toHaveBeenCalledWith(
          `tskv\tlevel=${method}\tmessage=Test message\t` +
            'params=["TestContext"]',
        );
      },
    );
  });
});
