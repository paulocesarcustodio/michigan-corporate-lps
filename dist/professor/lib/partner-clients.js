import { elProfessorClients } from './el-professor-clients.js';
import { michiganClients } from './michigan-clients.js';
function client(name, partner, tonalFile) {
    const collection = partner === 'Michigan' ? michiganClients : elProfessorClients;
    const logo = collection.find((item) => item.name === name);
    if (!logo)
        throw new Error(`Logo de cliente não encontrado: ${name}`);
    return {
        ...logo,
        partner,
        alt: logo.name,
        src: `https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/partner-clientes-gold/${tonalFile}.svg`,
    };
}
// Curation and relationship sources: reference/CLIENT-SELECTION.md.
// Each group includes customers from both partners.
export const partnerClientRows = [
    [
        { ...client('BASF', 'Michigan', 'basf'), height: 41 },
        client('Johnson & Johnson', 'El Professor', 'johnson-johnson'),
        client('Lenovo', 'Michigan', 'lenovo-vector'),
        client('Novo Nordisk', 'El Professor', 'novo-nordisk'),
        client('Vale', 'Michigan', 'vale'),
        client('WEG', 'El Professor', 'weg'),
    ],
    [
        {
            ...client('Ambev BEES', 'Michigan', 'ambev'),
            name: 'Ambev',
            alt: 'Ambev',
            width: 500,
            height: 113,
        },
        client('Vivo', 'El Professor', 'vivo'),
        client('Omron', 'Michigan', 'omron'),
        client('Falconi', 'El Professor', 'falconi'),
        client('Vallourec', 'Michigan', 'vallourec'),
        client('Biogen', 'El Professor', 'biogen'),
    ],
    [
        client('Motorola', 'Michigan', 'motorola'),
        client('Loft', 'El Professor', 'loft'),
        client('CI&T', 'Michigan', 'ci-and-t'),
        client('Housi', 'El Professor', 'housi'),
        client('Vermeer', 'Michigan', 'vermeer'),
    ],
];
export const partnerClients = partnerClientRows.flat();
// Keep the twelve brands from the original opening frame visible at all times.
export const featuredPartnerClients = partnerClientRows.slice(0, 2).flat();
