type ClientLogo = {
  name: string;
  file: string;
  width: number;
  height: number;
  blendBackground?: boolean;
  padded?: boolean;
};

export const elProfessorClients: ClientLogo[] = [
  { name: "Vivo", file: 'vivo.png', width: 240, height: 100 },
  { name: "Janssen", file: 'janssen.png', width: 240, height: 100 },
  { name: "Natalia Beauty Group", file: 'natalia-beauty.png', width: 240, height: 100 },
  { name: "Governo do Estado de Rondônia", file: 'rondonia.png', width: 240, height: 100 },
  { name: "Sebrae", file: 'sebrae.png', width: 240, height: 100 },
  { name: "RenovaBR", file: 'renovabr.png', width: 240, height: 100 },
  { name: "Instituto de Formação de Líderes", file: 'ifl.png', width: 217, height: 85 },
  { name: "WEG", file: 'weg.png', width: 202, height: 85 },
  { name: "Kinsol", file: 'kinsol.png', width: 217, height: 85 },
  { name: "BelEnergy", file: 'belenergy.png', width: 217, height: 85 },
  { name: "USP", file: 'usp.png', width: 217, height: 85 },
  { name: "Albert Einstein — Instituto Israelita de Ensino e Pesquisa", file: 'albert-einstein.png', width: 217, height: 85 },
  { name: "ESPM", file: 'espm.png', width: 217, height: 85 },
  { name: "Ibmec", file: 'ibmec.png', width: 217, height: 85 },
  { name: "Housi", file: 'housi.png', width: 217, height: 85 },
  { name: "Loft", file: 'loft.png', width: 217, height: 85 },
  { name: "Grupo ATTO", file: 'grupo-atto.png', width: 217, height: 85 },
  { name: "BAPS — Brazilian Association of Plastic Surgeons", file: 'baps.png', width: 217, height: 85 },
  { name: "GATE", file: 'gate.jpg', width: 209, height: 241, blendBackground: true },
  { name: "Johnson & Johnson", file: 'johnson-johnson.png', width: 1280, height: 243 },
  { name: "Biogen", file: 'biogen.png', width: 800, height: 281 },
  { name: "CEAPE", file: 'ceape.png', width: 150, height: 150, blendBackground: true, padded: true },
  { name: "Falconi", file: 'falconi.svg', width: 1000, height: 350 },
  { name: "Novo Nordisk", file: 'novo-nordisk.svg', width: 177, height: 126 },
  { name: "BOPE", file: 'bope.svg', width: 512, height: 512 },
];
