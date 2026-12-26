import { it, expect } from 'vitest';
import { makeSlug, formatJson } from '../../src/lib/tools';
it('normaliza acentos y rechaza slugs vacíos',()=>{expect(makeSlug('  ¡Cómo diseñar URLs 2026! ')).toBe('como-disenar-urls-2026');expect(()=>makeSlug('😊')).toThrow();});
it('JSON conserva valores, compacta y rechaza sintaxis inválida',()=>{expect(formatJson('{"ok":true,"n":null}',true)).toBe('{"ok":true,"n":null}');expect(JSON.parse(formatJson('[1,"a",false]'))).toEqual([1,'a',false]);expect(()=>formatJson('{"x":1,}')).toThrow('JSON inválido');expect(()=>formatJson(' '.repeat(100001))).toThrow('límite');});
