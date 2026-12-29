import test from 'node:test';
import assert from 'node:assert/strict';
import { findLinajeTxidBySlug, LINAJE_SLUG_INDEX } from '../src/data/linajeIndex.js';
import { resolveLinajeMeta } from '../src/data/linajeMeta.js';

const familia = [
  ['monet-ramirez', 'vovid-caliente', 'frida-ramirez'],
  ['yaqui-ramirez', 'jicamo-lopez', 'tabasquena-alatorre'],
  ['tlatoani-ramirez', 'yaqui-ramirez', 'monet-ramirez'],
];

for (const [slug, padre, madre] of familia) {
  test(`${slug} se resuelve por nombre y token con ambos progenitores`, () => {
    const txid = findLinajeTxidBySlug(slug);
    assert.match(txid, /^[0-9a-f]{64}$/);
    assert.equal(Object.values(LINAJE_SLUG_INDEX).filter(id => id === txid).length, 1);
    const ficha = resolveLinajeMeta({ slug });
    assert.equal(ficha.slug, slug);
    assert.equal(ficha.tokenId, txid);
    assert.equal(ficha.txid, txid);
    assert.equal(resolveLinajeMeta({ txid }), ficha);
    for (const [rol, nombre] of Object.entries({ padre, madre })) {
      assert.equal(ficha[rol], findLinajeTxidBySlug(nombre));
      assert.equal(resolveLinajeMeta({ txid: ficha[rol] }).slug, nombre);
    }
  });
}

test('La URL original de Tabasqueña y la ruta sin tilde apuntan a la misma ficha', () => {
  const slug = 'tabasqueña-alatorre';
  const txid = findLinajeTxidBySlug('tabasquena-alatorre');
  assert.equal(findLinajeTxidBySlug(slug), txid);
  assert.equal(resolveLinajeMeta({ slug }), resolveLinajeMeta({ txid }));
});
