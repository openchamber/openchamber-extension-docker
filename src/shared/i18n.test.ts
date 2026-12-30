import { afterEach, describe, expect, test } from 'bun:test';

import { setLanguage, t } from './i18n.ts';

describe('t', () => {
  afterEach(() => setLanguage('en'));
  test('falls back to the English source string by default', () => {
    setLanguage('en');
    expect(t('action.start', 'Start')).toBe('Start');
    expect(t('status.startEngine', 'Start {name}', { name: 'Colima' })).toBe('Start Colima');
  });

  test('uses the Simplified dictionary for zh-CN, with parameters', () => {
    setLanguage('zh-CN');
    expect(t('action.start', 'Start')).toBe('启动');
    expect(t('status.startEngine', 'Start {name}', { name: 'Colima' })).toBe('启动 Colima');
    expect(t('logs.of', '{shown} of ', { shown: 3, count: 10 })).toBe('3/10 匹配，');
  });

  test('zh-TW and other languages keep English until they have their own dictionary', () => {
    setLanguage('zh-TW');
    expect(t('action.start', 'Start')).toBe('Start');
    setLanguage('de');
    expect(t('action.start', 'Start')).toBe('Start');
  });

  test('an untranslated key falls back to English even in zh-CN', () => {
    setLanguage('zh-CN');
    expect(t('not.in.the.dictionary', 'Something new')).toBe('Something new');
    expect(t('not.in.the.dictionary', '{count} things', { count: 2 })).toBe('2 things');
  });

  test('a missing parameter is left as the placeholder', () => {
    setLanguage('zh-CN');
    expect(t('status.startEngine', 'Start {name}')).toBe('启动 {name}');
  });
});
