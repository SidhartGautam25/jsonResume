export type ParsedContentItem = {
  type: string;
  value?: string;
};

export type ParsedElement = {
  type: string;
  content: ParsedContentItem[];
  styles: Record<string, string>;
  isInline: boolean;
  src?: string | null;
  url: string | null;
  layout: string | null;
  gap: string | null;
};

export type ParsedResume = {
  pageStyles?: Record<string, string>;
  elements: ParsedElement[];
};

export type RenderColumn = {
  name: string;
  width: string | null;
  styles: Record<string, string | null>;
  elements: ParsedElement[];
  stretchRemaining?: boolean;
};

export type RenderSection =
  | { type: 'elements'; elements: ParsedElement[] }
  | {
      type: 'columns';
      columns: RenderColumn[];
      gap: string;
      stretchRemaining?: boolean;
    };

const COLUMN_STYLE_MAP: Record<string, string> = {
  backgroundColor: 'columnBackgroundColor',
  padding: 'columnPadding',
  paddingTop: 'columnPaddingTop',
  paddingBottom: 'columnPaddingBottom',
  paddingLeft: 'columnPaddingLeft',
  paddingRight: 'columnPaddingRight',
  borderWidth: 'columnBorderWidth',
  borderColor: 'columnBorderColor',
  borderRadius: 'columnBorderRadius',
};

export const groupLineElements = (elements: ParsedElement[]): ParsedElement[][] =>
  elements.reduce<ParsedElement[][]>((acc, element) => {
    if (element.isInline && acc.length > 0) {
      acc[acc.length - 1].push(element);
    } else {
      acc.push([element]);
    }
    return acc;
  }, []);

export const isEmptySpacerElement = (element: ParsedElement): boolean => {
  if (element.styles?.height !== 'remaining') {
    return false;
  }
  if (element.type === 'img' || element.type === 'hr' || element.type === 'vr') {
    return false;
  }
  const hasVisibleContent = (element.content || []).some((item) => {
    if (item.type === 'dot' || item.type === 'pipe' || item.type === 'break') {
      return true;
    }
    return Boolean(item.value && item.value.trim().length > 0);
  });
  return !hasVisibleContent;
};

export const isLikelyHeadingGroup = (lineGroup: ParsedElement[]): boolean => {
  if (lineGroup.length !== 1) {
    return false;
  }
  const element = lineGroup[0];
  if (element.type === 'hr' || element.type === 'vr' || element.type === 'img') {
    return false;
  }
  const content = element.content || [];
  if (content.some((item) => item.type === 'dot')) {
    return false;
  }
  const text = content.map((item) => item.value || '').join('').trim();
  if (!text || text.length > 72) {
    return false;
  }
  const size = Number(element.styles?.size || 0);
  const weight = Number(element.styles?.fontWeight || 0);
  const isUppercase = element.styles?.transform === 'uppercase';
  return isUppercase || size >= 16 || weight >= 600;
};

export const groupRenderSections = (elements: ParsedElement[]): RenderSection[] => {
  const sections: RenderSection[] = [];

  for (let index = 0; index < elements.length; index += 1) {
    const element = elements[index];
    const columnName = element.styles?.column;

    if (!columnName) {
      sections.push({ type: 'elements', elements: [element] });
      continue;
    }

    const columnElements: ParsedElement[] = [];

    while (index < elements.length && elements[index].styles?.column) {
      columnElements.push(elements[index]);
      index += 1;
    }

    index -= 1;

    const columns: RenderColumn[] = [];
    const byName = new Map<string, RenderColumn>();

    columnElements.forEach((columnElement) => {
      const name = columnElement.styles.column;
      if (!byName.has(name)) {
        const columnConfig: RenderColumn = {
          name,
          width: columnElement.styles.columnWidth || null,
          styles: {
            backgroundColor: columnElement.styles.columnBackgroundColor || null,
            padding: columnElement.styles.columnPadding || null,
            paddingTop: columnElement.styles.columnPaddingTop || null,
            paddingBottom: columnElement.styles.columnPaddingBottom || null,
            paddingLeft: columnElement.styles.columnPaddingLeft || null,
            paddingRight: columnElement.styles.columnPaddingRight || null,
            borderWidth: columnElement.styles.columnBorderWidth || null,
            borderColor: columnElement.styles.columnBorderColor || null,
            borderRadius: columnElement.styles.columnBorderRadius || null,
          },
          elements: [],
        };
        byName.set(name, columnConfig);
        columns.push(columnConfig);
      }

      const columnConfig = byName.get(name);
      if (!columnConfig) {
        return;
      }

      if (!columnConfig.width && columnElement.styles.columnWidth) {
        columnConfig.width = columnElement.styles.columnWidth;
      }

      Object.entries(COLUMN_STYLE_MAP).forEach(([styleKey, elementKey]) => {
        if (!columnConfig.styles[styleKey] && columnElement.styles[elementKey]) {
          columnConfig.styles[styleKey] = columnElement.styles[elementKey];
        }
      });

      columnConfig.elements.push(columnElement);
    });

    const columnGap =
      columnElements.find((columnElement) => columnElement.styles?.columnGap)?.styles?.columnGap || '24';
    const stretchRemaining = columns.some((column) =>
      column.elements.some((columnElement) => columnElement.styles?.height === 'remaining')
    );

    sections.push({ type: 'columns', columns, gap: columnGap, stretchRemaining });
  }

  const mergedSections: RenderSection[] = [];
  sections.forEach((section) => {
    const previousSection = mergedSections[mergedSections.length - 1];
    if (section.type === 'elements' && previousSection?.type === 'elements') {
      previousSection.elements.push(...section.elements);
    } else {
      mergedSections.push(section);
    }
  });

  return mergedSections;
};
