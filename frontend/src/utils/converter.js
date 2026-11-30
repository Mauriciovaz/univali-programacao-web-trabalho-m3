const converterData = (data) => {
    const newDate = data.split(':')[0].split('T')[0];
    return `${newDate.split('-')[2]}/${newDate.split('-')[1]}/${newDate.split('-')[0]}`;
};

const converterValor = (value) => {
    const newValue = Number(value).toFixed(2).replace('.', ',');
    return `R$ ${newValue}`;
};


export { converterData, converterValor };
