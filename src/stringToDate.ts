export default function stringToDate(text:string):Date{
    const [datePtBr, time] = text.split(' ');

    if (!datePtBr || !time) {
        throw new Error('Formato de data inválido. Use DD/MM/AAAA HH:MM');
    }

    const [day, month, year] = datePtBr.split('/').map(Number);
    const [hour, min] = time.split(':').map(Number)

    if(
        day === undefined ||
        month === undefined ||
        year === undefined ||
        hour === undefined ||
        min === undefined
    ) {
        throw new Error('Valores de data ou hora incompletos');
    }
    
    return new Date(year, month -1, day, hour, min);
}