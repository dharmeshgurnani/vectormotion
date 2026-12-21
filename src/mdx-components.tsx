import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { blocksdict, VectorMotionBlock } from '@/components/vectormotion/util/vector-motion-block';
import { SourceCode } from '@/components/source-code';
import * as TabsComponents from 'fumadocs-ui/components/tabs'
import { TypeTable } from 'fumadocs-ui/components/type-table';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ...TabsComponents,
    ...components,
    VectorMotionBlock,
    SourceCode,
    TypeTable,
  };
}
