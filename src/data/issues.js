export const initialIssues = [];

export const getIssues = () => {
    try {
        const data = localStorage.getItem('issues');
        if (data) return JSON.parse(data);
    } catch (e) {
        console.error("Local storage error", e);
    }

    localStorage.setItem('issues', JSON.stringify(initialIssues));
    return initialIssues;
};

export const addIssue = (issue) => {
    const current = getIssues();
    current.unshift(issue); // Add to the beginning
    localStorage.setItem('issues', JSON.stringify(current));
    return issue;
};

export const updateIssueStatus = (id, newStatus) => {
    const current = getIssues();
    const issueIndex = current.findIndex(i => i.id === id);
    if (issueIndex !== -1) {
        current[issueIndex].status = newStatus;
        localStorage.setItem('issues', JSON.stringify(current));
    }
};

export const addIssueComment = (id, comment) => {
    const current = getIssues();
    const issueIndex = current.findIndex(i => i.id === id);
    if (issueIndex !== -1) {
        if (!current[issueIndex].comments) {
            current[issueIndex].comments = [];
        }
        current[issueIndex].comments.push(comment);
        localStorage.setItem('issues', JSON.stringify(current));
    }
};

export const deleteIssue = (id) => {
    const current = getIssues();
    const updated = current.filter(i => i.id !== id);
    localStorage.setItem('issues', JSON.stringify(updated));
};

export const getFlaggedComments = () => {
    try {
        const data = localStorage.getItem('flaggedComments');
        if (data) return JSON.parse(data);
    } catch (e) {
        console.error("Local storage error", e);
    }
    return [];
};

export const addFlaggedComment = (comment) => {
    const current = getFlaggedComments();
    current.push(comment);
    localStorage.setItem('flaggedComments', JSON.stringify(current));
};

export const deleteFlaggedComment = (id) => {
    const current = getFlaggedComments();
    const updated = current.filter(c => c.id !== id);
    localStorage.setItem('flaggedComments', JSON.stringify(updated));
};
