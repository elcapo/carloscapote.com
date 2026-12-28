import type { CollectionEntry } from 'astro:content';

export function gruposDeApuntes(apuntes: CollectionEntry<'apuntes'>[]) {
  return [...new Set(apuntes.flatMap((apunte) => {
    const [grupo, ...resto] = apunte.id.split('/');
    return resto.length && grupo !== 'tags' ? [grupo] : [];
  }))].sort((a, b) => a.localeCompare(b, 'es'));
}

export function nombreGrupo(grupo: string) {
  if (grupo === 'calculo') return 'Cálculo';
  const nombre = grupo.replaceAll('-', ' ');
  return nombre.charAt(0).toLocaleUpperCase('es') + nombre.slice(1);
}
