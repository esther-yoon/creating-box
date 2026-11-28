function createTable(width, height) {
    const tableElement = document.getElementById('table-container');
    const table = document.createElement('table');

    for (let rowPosition = 0; rowPosition < height; rowPosition++) {
        const rowElement = document.createElement('tr');

        for (let columnPosition = 0; columnPosition < width; columnPosition++) {
            const columnElement = document.createElement('td');
           
            rowElement.appendChild(columnElement);
        }

        table.appendChild(rowElement);
    }

    tableElement.appendChild(table);
}

function buttonClick() {
    const width = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);

    if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
        alert("Please enter the right input");
        return;
    }

    createTable(width, height);
}

document.querySelector('button').addEventListener('click', buttonClick);


