const handleCSVFile = (file) => {
    setFileName(file ? file.name : '');
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const text = e.target.result;
        // Simple CSV parsing: get header row as variables
        const lines = text.split(/\r?\n/);
        if (lines.length > 0) {
            const header = lines[0].split(',').map(h => h.trim());
            setVariables(header);
        }
    };
    reader.readAsText(file);
};
export default handleCSVFile;