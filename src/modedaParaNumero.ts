export default function modedaParaNumero(moeda:string): number | null{
    const result = Number(String(moeda).replaceAll('.', '').replace(',', '.'));

    return isNaN(result) ? null : result
}