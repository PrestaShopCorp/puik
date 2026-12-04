import { type VueElementConstructor } from 'vue';

// `{}` est volontaire : chaque composant est enregistré en castant son
// `VueElementConstructor<XProps>` vers ce type commun, et seul `{}` accepte
// n'importe quel jeu de props. `Record<string, never>` ou `object` refusent
// la conversion (voir packages/web-components/components/*.ts).
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CustomElementWithName extends VueElementConstructor<{}> {
  ceName?: string
}
