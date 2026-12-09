export const SERVICE_GROUPS = {
  home: {
    label: 'Home services',
    categories: [
      { value: 'plumbing', label: 'Plumbing' },
      { value: 'electrical', label: 'Electrical' },
      { value: 'carpentry', label: 'Carpentry' },
      { value: 'painting', label: 'Painting' },
    ],
  },
  it: {
    label: 'Digital and IT services',
    categories: [
      { value: 'web', label: 'Web development' },
      { value: 'design', label: 'Graphic design' },
      { value: 'repair', label: 'Phone and computer repair' },
    ],
  },
};

export function getGroupLabel(value) {
  return SERVICE_GROUPS[value]?.label ?? '';
}

export function getCategoryLabel(value) {
  for (const group of Object.values(SERVICE_GROUPS)) {
    const match = group.categories.find((c) => c.value === value);
    if (match) return match.label;
  }
  return '';
}