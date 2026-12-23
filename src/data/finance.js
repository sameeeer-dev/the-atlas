
export const financeCategories = [
  'Green Bonds',
  'Sustainability-Linked Finance',
  'Transition Finance',
  'Climate Investment',
  'Carbon Markets',
  'Blended Finance',
  'Other'
];

const financeRecords = [];

export function validateFinanceRecords(records) {
  const issues = [];
  const ids = new Set();

  for (const item of records) {
    if (!item.id) {
      issues.push('Finance record is missing an ID.');
    } else if (ids.has(item.id)) {
      issues.push(`Duplicate finance ID: ${item.id}`);
    } else {
      ids.add(item.id);
    }

    if (!item.title) {
      issues.push(`${item.id}: Missing title.`);
    }

    if (!financeCategories.includes(item.category)) {
      issues.push(`${item.id}: Invalid finance category.`);
    }

    if (!item.issuer) {
      issues.push(`${item.id}: Missing issuer.`);
    }

    if (!item.announcementDate) {
      issues.push(`${item.id}: Missing announcement date.`);
    }

    if (!item.source?.title || !item.source?.url) {
      issues.push(`${item.id}: Incomplete source information.`);
    }

    if (!item.evidenceStatus) {
      issues.push(`${item.id}: Missing evidence status.`);
    }
  }

  if (issues.length === 0) {
    console.info('THE ATLAS FINANCE VALIDATION: PASSED');
    console.info(`Finance records checked: ${records.length}`);
  } else {
    console.warn('THE ATLAS FINANCE VALIDATION: ISSUES FOUND');
    issues.forEach(issue => console.warn(issue));
  }

  return issues;
}

export default financeRecords;
