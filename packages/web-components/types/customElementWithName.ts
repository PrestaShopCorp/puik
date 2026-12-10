import { type VueElementConstructor } from 'vue';

// `{}` is deliberate: every component is registered by casting its
// `VueElementConstructor<XProps>` to this shared type, and only `{}` accepts
// any set of props. `Record<string, never>` and `object` both reject the
// conversion (see packages/web-components/components/*.ts).
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CustomElementWithName extends VueElementConstructor<{}> {
  ceName?: string
}
