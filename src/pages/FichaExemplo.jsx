import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateFichaHTML } from "@/pages/Recommendations";
import { buildFichaDocument, printHtmlDocument } from "@/lib/fichaHTML";

const PRODUTOS = [
  {
    product_name: "Mancozeb 800 WG",
    active_ingredient: "Mancozebe",
    target: "Antracnose",
    unit: "kg",
    dose: 2,
    total_quantity: 25,
    carencia: "7 dias",
    application_mode: "ÁREA",
    tipo_produto: "Sal Solúvel",
    dose_bula: "2,0 kg/ha",
    obs: "Não aplicar com vento acima de 10 km/h.",
  },
  {
    product_name: "Amistar Top",
    active_ingredient: "Azoxistrobina + Difenoconazol",
    target: "Mancha-preta",
    unit: "L",
    dose: 0.4,
    total_quantity: 5,
    carencia: "14 dias",
    application_mode: "ÁREA",
    tipo_produto: "Líquido",
    dose_bula: "0,4 L/ha",
  },
  {
    product_name: "Envidor",
    active_ingredient: "Espirodiclofen",
    target: "Ácaro-vermelho",
    unit: "L",
    dose: 0.3,
    total_quantity: 3.75,
    carencia: "7 dias",
    application_mode: "ÁREA",
    tipo_produto: "Líquido",
    dose_bula: "0,3 L/ha",
  },
  {
    product_name: "Vertimec 18 EC",
    active_ingredient: "Abamectina",
    target: "Ácaro-da-teia",
    unit: "L",
    dose: 0.5,
    total_quantity: 6.25,
    carencia: "3 dias",
    application_mode: "ÁREA",
    tipo_produto: "Líquido",
    dose_bula: "0,5 L/ha",
    obs: "Produto de alta toxicidade: usar EPI completo.",
  },
  {
    product_name: "Nimbus",
    active_ingredient: "Óleo mineral parafínico",
    target: "Cochonilha",
    unit: "L",
    dose: 3,
    total_quantity: 37.5,
    carencia: "Não se aplica",
    application_mode: "ÁREA",
    tipo_produto: "Líquido",
    dose_bula: "3,0 L/ha",
  },
  {
    product_name: "Sulfato de Magnésio",
    active_ingredient: "Magnésio (Mg)",
    target: "Deficiência nutricional",
    unit: "kg",
    dose: 5,
    total_quantity: 62.5,
    carencia: "Não se aplica",
    application_mode: "ÁREA",
    tipo_produto: "Sal Solúvel",
    dose_bula: "5,0 kg/ha",
  },
  {
    product_name: "Ácido Bórico",
    active_ingredient: "Boro (B)",
    target: "Deficiência de boro",
    unit: "kg",
    dose: 1,
    total_quantity: 12.5,
    carencia: "Não se aplica",
    application_mode: "ÁREA",
    tipo_produto: "Sal Solúvel",
    dose_bula: "1,0 kg/ha",
  },
  {
    product_name: "Break-Thru",
    active_ingredient: "Siliconado",
    target: "Redutor de tensão superficial",
    unit: "mL",
    dose: 100,
    total_quantity: 1250,
    carencia: "Não se aplica",
    application_mode: "ÁREA",
    tipo_produto: "Líquido",
    dose_bula: "100 mL/ha",
  },
];

const ITEM_EXEMPLO = {
  ra: {
    code: "RA 128",
    type: "PULVERIZAÇÃO",
    orchard_code: "P12",
    orchard_name: "Quadra Norte",
    orchard_area: 12.5,
    date: "2026-12-11",
    liters_per_ha: 1000,
    application_observations:
      "Aplicar nas horas mais frescas do dia, com vento entre 3 e 10 km/h. Verificar a calibração do pulverizador antes de iniciar e não aplicar com chuva prevista nas próximas 6 horas.",
    climate_conditions: "Temp: 15–30°C | Vento: 0–10 km/h | Umidade: 60–90%",
    machine_config: "Pressão 3,5 bar · Bicos 110-02",
    implement_config: "Vazão calibrada para 1.000 L/ha",
  },
  products: PRODUTOS,
  machine: { name: "John Deere 6110J" },
  implement: {
    name: "Pulverizador Jacto 2.000 L",
    tank_capacity_liters: 2000,
    marcha_trabalho: "4L",
    rpm: 1800,
  },
  operation: { code: "12", name: "Pulverização" },
  tipo_operacao: {
    epis_predefinidos: JSON.stringify([
      "Luva nitrílica",
      "Óculos de proteção",
      "Macacão impermeável",
      "Botina de segurança",
      "Respirador semifacial",
    ]),
    epis_adicionais: "Boné árabe, Protetor solar",
    lembretes:
      "Realizar tripla lavagem das embalagens\nConferir calibração dos bicos antes de iniciar\nSinalizar a área durante a aplicação",
    aviso_critico: "Realizar Tripla Lavagem e descartar as embalagens no depósito de vasilhames",
  },
};

export default function FichaExemplo() {
  const html = useMemo(
    () => buildFichaDocument(generateFichaHTML(ITEM_EXEMPLO, true), { autoPrint: false }),
    []
  );

  return (
    <div className="min-h-screen bg-muted/40 pb-10">
      <div className="bg-primary text-primary-foreground px-4 py-5 rounded-b-3xl">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <Link to="/recomendacoes">
            <button className="p-2 rounded-xl hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Ficha de Exemplo
            </h1>
            <p className="text-primary-foreground/70 text-sm">RA fictícia com 8 produtos</p>
          </div>
          <Button
            variant="secondary"
            className="rounded-xl gap-2 shrink-0"
            onClick={() => printHtmlDocument(html)}
          >
            <Printer className="w-4 h-4" />
            Imprimir
          </Button>
        </div>
      </div>

      <div className="max-w-[210mm] mx-auto px-4 py-4">
        <p className="text-xs text-muted-foreground mb-3">
          Ficha fictícia, apenas para conferir o layout em uma folha A4. Nenhum dado real é usado.
        </p>
        <div className="overflow-auto">
          <iframe
            title="Ficha de exemplo"
            srcDoc={html}
            style={{ width: "210mm", height: "297mm" }}
            className="bg-white shadow-xl border border-border rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}