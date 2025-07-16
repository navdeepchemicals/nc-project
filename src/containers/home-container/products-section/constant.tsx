import ChemicalIcon1 from "@/public/images/chemical_icon_1.png";
import ChemicalIcon2 from "@/public/images/chemical_icon_2.png";
import ChemicalIcon3 from "@/public/images/chemical_icon_3.png";
import ChemicalIcon4 from "@/public/images/chemical_icon_4.png";
import ChemicalIcon5 from "@/public/images/chemical_icon_5.png";
import ChemicalIcon6 from "@/public/images/chemical_icon_6.png";
import ChemicalIcon1Hover from "@/public/images/chemical_icon_1_hover.png";
import ChemicalIcon2Hover from "@/public/images/chemical_icon_2_hover.png";
import ChemicalIcon3Hover from "@/public/images/chemical_icon_3_hover.png";
import ChemicalIcon4Hover from "@/public/images/chemical_icon_4_hover.png";
import ChemicalIcon5Hover from "@/public/images/chemical_icon_5_hover.png";
import ChemicalIcon6Hover from "@/public/images/chemical_icon_6_hover.png";
import { StaticImageData } from "next/image";

export type ProductType = {
  icon: StaticImageData;
  hover_icon: StaticImageData;
  label: string;
  description: string;
  content: string;
  route: string;
  product_name: string[];
  product_content: string[];
};

export const ProductCardData: ProductType[] = [
  {
    icon: ChemicalIcon1,
    hover_icon: ChemicalIcon1Hover,
    label: "Specialty Chemicals",
    description:
      "These Chemicals are advanced compounds designed for specific industrial applications, offering unique properties and performance benefits for specialised needs.",
    content: "",
    route: "speciality-chemicals",
    product_name: [
      "Ethylene Urea (2-Imidazolidinone)",
      "Dimethyl Urea",
      "1,3 Dimethyl-2-Imidazolidinone (DMI)",
      "N-(2-Hydroxyethyl) Ethylene Urea",
      "Cyclopentanone",
      "Disodium Cocoamphodiacetate – Amphoteric Surfactant",
      "Formaldehyde Scavenger",
      "Bisphenol",
      "Para Toluene Sulphonyl Choride",
    ],
    product_content: [
      "The most important use of Ethylene Urea is in the preparation of Dimethylol Ethylene Urea (DMEU) which is a textile finishing agent giving excellent dimensional stability and crease resistance to cotton blends. It is also used as a formaldehyde scavenger in systems with excess free formaldehyde. \n\nDMEU is easily manufactured by reaction of Ethylene Urea with formaldehyde to give low free formaldehyde resins. DMEU is also used as a catalyst in the stabilisation of the copolymers of trioxane,in dispersion coating, in adhesive formulation. \n\nEthylene Urea is also used in corrosion inhibitors, in rice starch as viscosity modifier and as a formaldehyde scavenger and for non formaldehyde resins for textile finishes.",
      "1,1- Dimethyl Urea  (N,N-dimethylurea)   has been used in the Dowex-50W ion exchange  resin-promoted synthesis  of N,N′-disubstituted-4-aryl-3,4-dihydropyrimidinones. \n\nDimethylurea is a colorless powder, used as building block for active ingredients or intermediate for formaldehyde-free textile additives.",
      "1,3-Dimethyl-2-imidazolidinone (DMI) is a cyclic urea used as a high-boiling polar aprotic solvent. It is colourless, transparent, highly polar and has high thermal and chemical stability. \n\nIn many applications, DMI can be used as a substitute or replacement for the carcinogenic solvent HMPA as well as toxic solvent NMP. \n\nDMI has a boiling point of 225 °C, a flash point of 120 °C and a melting point of 8.2 °C. DMI has excellent solvating ability for both inorganic and organic compounds.",
      "N-(2-Hydroxyethyl) Ethylene Urea (2 HEEU) as a raw material, it is used as adhesives, chemical intermediates, paints,  colorant and coatings, bioscience, agrochemicals, plastics , polymer, fiber, textile and leather auxiliaries etc. \n\nIt reduces VOCs and increases solids level, while maintain film properties of solvent based and water borne industrial baking coatings crosslinked with amino resins. \n\nIt significantly improves the gloss and clarity of emulsion based coatings, and increases the open-time of water borne system.",
      "Used in production of , cylopentanone derivatives in the perfume industry eg Cyclopentylamine, Cyclopentanol and jasmine-fragrant material. Manufacture of insecticides and pesticides. \n\nUsed in the production of synthetic resins and rubber adhesives. Intermediate in the pharmaceutical industry. Used as a thinner for epoxies. \n\nAs a solvent it is used in paint and varnish removers, as dry cleaning agent and for oil extraction.",
      "Disodium Cocoamphodiacetate  - Amphoteric Surfactant (Navdeenol C2M) is an excellent amphoteric surface active agent which reacts more anionically in the alkaline range and more cationically in the acidic range. Besides, it is compatible with all anionic, cationic and nonionic in all proportions. \n\nThe wide ranging applications of this product display its versatility, from non-irritant shampoos, skin cleaners and other cosmetics end uses to emulsifiers, solubilisers and stabilizers in pharmaceutical  applications, light duty detergents and heavy duty liquid industrial cleansers",
      "Formaldehyde scavenging agent are ethylene urea based proprietary formulation used as formaldehyde scavenger for formaldehyde based resins & particleboards. \n\nThey can reduce excess free formaldehyde in phenolic, Melamine, Glyoxal and Urea Formaldehyde resin systems. \n\nThey are used in the industries such as Resin, Paper , Coatings, Construction , Textile , Wood panels. \n\nThey can be incorporated in Resin, can be applied for both pre-treatment & post-treatment or Sprayed on Panels (wood for Instance)",
      "Bisphenol-S (Navdeepol BS – 98)    is   used as a coupler   for photography, tanning agents and electroplating  chemicals. Also as modifiers  for leather , fiber  optics  and epoxy curing agents. It has excellent heat resistance, light resistance and oxidation resistance,  is polycarbonate, epoxy resin and polysulfide, polyether sulfone, polyether resin raw material , etc",
      "p-Toluene sulphonyl chloride,  used in organic synthesis. Also used as a precursor in the production of dyes and saccharin. It acts as a dehydrating agent in the conversion of urea to carbodiimide and converts alcohols into the corresponding toluenesulfonate esters. It is also employed as a flow-promoting agent for paints, an adhesive, nitrocellulose, coating material and as a plasticizer for polyamides.",
    ],
  },
  {
    icon: ChemicalIcon2,
    hover_icon: ChemicalIcon2Hover,
    label: "Alkyl Aryl Sulfonic Acids & their Derivatives",
    description:
      "These Acids are heavy alkylates and are used in detergents, wetting agents, penetrants, emulsifiers and industrial processes for their surfactant properties.",
    content: "",
    route: "alkyl-aryl-sulfonic-acids-and-their-derivatives",
    product_name: [
      "Para Toluene Sulphonic Acid (P.T.S.A.Solid & Liquid Grades.)",
      "Sodium Toluene Sulphonate",
      "Xylene Sulphonic Acid",
      "Phenol Sulphonic Acid",
      "Sodium Cumene Sulphonate - 40 % & 90 %",
      "Sodium Xylene  Sulphonate -40% & 90 %",
    ],
    product_content: [
      "Para Toluene Sulphonic acid is used in the manufacture of phthalate plasticizer, Resin hardener, and as esterification reaction catalyst. \n\nIt is used as a catalyst for curing cold setting foundry cores in plastics, coatings intermediate, hardening agent in plastics, activator for nicotine insecticides, descaling agent in metal cleaning in electroplating baths. Use as catalyst in hardening of Phenolic resins used in foundry industries.",
      "Sodium Toluene Sulphonate ( Navdeetrope TS ) is used as a hydrotrope and viscosity modifier in detergent formulations. This can be incorporated in Alpha Olefin Sulphonate (AOS), and linear alkyl benzene sulphonate slurry at a concentration ranging from 3 – 5 % making the liquid formulation clear, more effective and more cheaper and would make dry detergent powder, free flowing and crisp",
      "Xylene sulphonic acid used in Esterification, thermoset resins for paints and coatings, pharmaceutical  and  phenolic foam and etc.",
      "Phenol Sulphonic Acid is essentially used in tin plating of metal.  It is also used for leather finishing in conjunction with formaldehyde and in curing of Phenolic resins. ",
      "Sodium Cumene Sulphonate - 40 % & 90 %  (NAVCUSOL 40/90) is used in liquid detergent formulations as a solubilizer, coupling agent and cloud point depressant. The hydrotropic or solubilizing property of NAVCUSOL 40/90 allows materials to be incorporated in formulations that normally are incompatible. NAVCUSOL 40/90 is also useful in lowering the cloud point or crystallization temperature of complex blends. NAVCUSOL 40/90 contains no alcohol so it will not decrease the flash point of your formulation.",
      "Sodium Xylene  Sulphonate -40% & 90 % (NAVDEETROPE XLCS/XS)  is used in liquid detergent formulations as a solubilizer, coupling agent and cloud point depressant. The hydrotropic or solubilizing property of NAVDEETROPE XLCS/XS  allows materials to be incorporated in formulations that normally are incompatible. NAVDEETROPE XLCS/XS  is also useful in lowering the cloud point or crystallization temperature of complex blends. NAVDEETROPE XLCS/XS  contains no alcohol so it will not decrease the flash point of your formulation.",
    ],
  },
  {
    icon: ChemicalIcon3,
    hover_icon: ChemicalIcon3Hover,
    label: "Fatty Acids & Derivatives",
    content: "",
    description:
      "These Acids are often used in the synthesis of organic and surfactants, slip additives and anti-blocking agents in plastic industries.",
    route: "fatty-acids-and-derivatives",
    product_name: ["STEARAMIDE / ERUCAMIDE", "N-METHYLOL STEARAMIDE"],
    product_content: [
      "Stearamide (Nevamide – 23)/ Erucamide(Nevamide –EA). These chemicals are used -- \n\nAs an antiblocking agent in plastics. \nExcellent softner for cotton textiles. \nAs a slip agent in various wax resin coated papers. \nOil or alcohol or solvent dyestuff solubiliser in printing inks manufacture and as antiflashing agent. \nAs an intermediate for manufacturing methylol stearamide a water repellant for cellulosics.",
      "N-Methylol Stearamide ( Nevamide-33) is essentially used in textile finishes either alone or in conjunction with Resins, Cross Linkers such as melamine formaldehyde, Glyoxal based finishes etc. or synergistically as a water based extender for water/oil repellant flouro chemicals such as “ Scotchguard “ type of finishes. \n\nNevamide- 33 is also used for surface coating finishes for leather, paper etc.  for achieving special surface treatment.",
    ],
  },
  {
    icon: ChemicalIcon4,
    hover_icon: ChemicalIcon4Hover,
    label: "Oil Field Chemicals & Corrosion Inhibitors",
    description:
      "These Chemicals effectively prevent general and localised corrosion, such as pitting and crevice corrosion. These are commonly used in the oil and gas industry to protect equipment, pipelines and storage tanks.",
    content: "",
    route: "oil-field-chemicals-and-corrosion-inhibitors",
    product_name: [
      "Corrosion Inhibitors",
      "Viscoelastic Surfactant",
      "Scale Inhibitors",
      "Demulsifiers",
      "Reserve Demulsifiers / Deoilers",
      "Bactericides / Biocides",
      "H2S/O2 /CO2 Scavengers",
      "Wax (paraffin) Remover",
      "Barite (Barium sulphate) Remover",
      "Sulfur Remover",
      "Scale Remover/ Descaling",
      "Waxy scale Remover",
      "Acid Corrosion Inhibitors",
      "Bactericides / Biocides",
      "Anti Sludge Agent",
      "Acid Emulsifiers",
    ],
    product_content: [
      `1) High temp.High pressure: 
      •	Our Acid corrosion inhibitor(ACI) is an organic high molecular weight  amine derivative formulated to protect N-80 steel line. Such corrosive duties are encountered while acid fracturing of Limestone base is done.
      •	Our ACI is used when acid attack such as Hydrochloric acid alone  or mixed with Hydrofluoric acid is of extreme severity with strength of 15% or 20% at temp.120°C,150°C, 175°C and  high pressure. \nOur ACI can also be used effectively in acid cleaning of Water Desalination Plants which have heat exchangers made of copper and cupro-nickel alloys. It does not contain Lead, Arsenic, chlorinated hydrocarbons, chromates or nitrates.
      \n2) Copper and Nickel Tubing corrosion inhibitor
      •	The product is designed to give minimum corrosion to metals like alloys of Copper and Nickel, when hydrochloric or sulphamic acids are used for dissolving scales, deposited in the heat exchanger tubes used in water desalination plants.
      \n3)  Corrosion inhibitor for pickling acids
      •	This product is especially designed to inhibit the attack of Nitric acid or Sulphamic acid and citric acid on stainless steel (SS-316)/Carbon steel /API 5L during industrial cleaning operations.Nevamine-CPNA being completely soluble  in  water is used alongwith    HNOз + HF  acid  or  Sulphamic  acid  in  pickling  and  chemical cleaning, when  the attack due to these acids is mild to moderate. 
      \n4) Oil line Gas line and Brine corrosion inhibitor
      •	It is  recommended for  use in pipelines and down hole wells treatment.  Our product is equally effective in sour (H2S) and sweet (CO2) gas systems and hence it is recommended in both sweet and sour gas systems.  This product is specially designed for the protection of oil line pipelines and down hole wells treatment, for corrodents like CO2, H2S and Brine.  
      \n5) Corrosion Inhibitor for Injection Water
      •	Our product is versatile product and can provide protection efficiency of 90% minimum on  SS 316/ SS 316L/API 5LX Gd B material at 50 C under various conditions.
      •	It can be used continuously depending upon the severity of corrosive conditions. 
      \n6) Corrosion inhibitor for Hydrotesting
      •	Pipelines for transportation of petroleum hydrocarbons ( crude oil / gas / petroleum products etc. ) are hydrostatically tested for their integrity before commissioning. 
      •	The water, (tap water / bore well water / sea water) used for hydrotesting, being saturated with oxygen poses the problem of electrochemical and microbiologically induced corrosion, due to Sulphate Reducing Bacteria (SRB) as well as aerobic bacteria, resulting in the blackening and breakdown of the inner surface of the pipeline. Hence it is necessary to treat such water with suitable chemical additives at optimum dosage to mitigate corrosion and microbial activities during test period.
      •	Our product can  controls the electrochemical and microbiologically induced corrosion           within  the desired levels specified when the desire doses are applied.The dose of product is depend upon quality of water use for hydrotesting.
      `,
      "Viscoelastic surfactant (Navdeenol –C2E)  is  used to increase the viscosity of acidizing soln. used in the oilfield at high temperature . It is tolerant to high TDS and salinity , also thermally stable above 150°C . It  is  less toxic to marine life and  biodegradable.",
      "Our product has high chelation and dispersion effects, high value of calcium tolerance, and excellent scale inhibition effects. It  can be used as scale  inhibitor in circulating cool water system and oilfield refill water system, especially in the condition of high hardness, high pH value. It has excellent scale inhibition ability to calcium carbonate, calcium phosphate and calcium sulfate. It can efficiently inhibit the formation of silica scale, and stabilize metal ions such as Zn, Mn and Fe. It is readily soluble in fresh water & brines. \n\nOur product is also use for squeeze treatment.",
      `Our product is based on  Alkylphenyl Ethoxylate with  high molecular weight. It is used the quick and effective separation of water from water-in-oil emulsions. This product is highly versatile and adaptable. It is most useful in applications with high paraffin wax contain crude oil and in low temperature environments.
       \nEffective performance rate in separating out water found in water-in-oil emulsions.
       \nEnhanced oil and water separation due to coalescent properties; breaks emulsion  stabilization thermodynamic barriers. 
       \nEffective emulsion-breaking on a variety of crude types, especially for high paraffin  wax.
       \nExceptional demulsification across a wide range of temperatures.
       \nDoes not stay with the water phase, therefore does not contribute to water pollution.
       \nStays with the fuel and actually improves burning characteristics of the fuel
       \nUses lower dosages than most competing products.
        `,
      `Our product is  aqueous blend of surfactants, suitable for use in oil- in water emulsions. It is soluble in water and insoluble in hydrocarbons.
        \nIt  is used to separate trace amount of oil from o/w emulsions. It is efficiently used to reduce oil content from 90 to 95 percent from the o/w emulsions.The actual injection rate which varies according to crude oil must be determined by the field test.
        \nWe recommend the users to consult our specialist to determine the most appropriate treatment.
        `,
      `Down hole colonization of the reservoir has a number of negative impacts. Slime-forming sessile bacteria can block pore throats and reduce the injectivity of water injection wells. Most damaging, however, is contamination with sulfate reducingbacteria (SRB) such as desulfovibrio. These bacteria metabolize the sulfate from surface injection waters into hydrogen sulfide gas. This acid gas level builds over time and causes enhanced corrosion, increased production costs (due to necessary H2S scavenging) and health and safety concerns. These bacteria are extremeophiles and are able to survive in the high salinity, high-pressure, elevated temperatures and moderate pH levels typical of many reservoirs. Once bacterial colonies are established, it is practically impossible to disinfect a reservoir. The only true method to control the down hole environment is to ensure adequate biocide use top side.
      \nDue to the toxicity of many biocides to both the environment and to those handling the products, regulatory restrictions on biocides and their use have become more stringent in recent years.The biocides offered by Navdeep are non-oxidizing surface-active organic types. They disrupt the typical function of the cell by their adsorption onto cell walls. Our biocides are less corrosive to production pipe work. 
      \nOur biocides are Aldehyde type, Amine type and non aldehyde - non amine type  particularly based on Bronopol, Isothiazoline, Quaternary ammonium compounds, Gluteraldehyde and Carbamates. 
      \nSelecting the right biocide depends upon the target organisms to be treated, the regulatory approvals applicable and the type of treatment regime proposed. Many of the biocide chemistries mentioned become inactive once they reach the surface environment and are readily biodegraded to benign metabolic products.
      `,
      `Hydrogen sulfide (H2S) naturally occurs in crude oil. There are many safety hazards associated with H2S, so it is important to effectively control it. H2S also has detrimental effects on production equipment as it is highly corrosive and can degrade process and storage infrastructure, leading to costly repairs.
        
        We offer monoethanoloamine (MEA) and monomethylamine (MMA) triazine H2S scavenger products that are specifically designed for:
        •	Crude oil
        •	Natural gas
        •	Liquefied petroleum gas (LPG)
        •	Steam-assisted gravity drainage (SAGD)
        •	Water treatment

        Our H2S scavengers can be utilized in many locations:
        •	Wellsites
        •	Production platforms
        •	Ships
        •	Pipelines
        •	Refineries
        •	Tank trucks
        •	Storage tanks
        •	Railcars

        Chemicals that react with H2S very often also have an affinity for CO2. The concentration of CO2 relative to H2S in natural gas is often very large (percent levels CO2 compared to a few parts per million (ppm) of H2S), which further makes removal of CO2 less attractive and more uneconomical. The need for selective removal of H2S therefore emerged as a key criterion for cost effective sweetening of natural gas.
        `,
      `Crude oil infrastructures are affected by wax depositions, both in pipelines and wells. Once precipitated, paraffin wax tends to agglomerate peripherally to the flow, next to its physical frontiers, leading to sectional decrease or, even, flow blockage.
        \nParaffin wax produced from crude oil consists primarily of long chain, saturated hydrocarbons (linear alkanes/ n-paraffins) with carbon chain lengths of C18 to C75+, having individual melting points from 40 to 70°C. This wax material is referred to as “macrocrystalline wax.” Naphthenic hydrocarbons (C18 to C36) also deposit wax, which is referred to as “microcrystalline wax.” Macrocrystalline waxes lead to paraffin problems in production and transport operations; microcrystalline waxes contribute the most to tank-bottom sludges
        \nDifferent types of methods are available to removal of deposits from pipeline out of that Chemical dissolution of wax deposits by exothermic reaction is most convenient method.
        \nMost important characteristic of our product  is that after treating with them wax is in pourable form even at room temperature which is convenient to remove wax or deposits from pipeline.
        `,
      `As brine, oil, and/or gas proceed from the formation to the surface, pressure and temperature change and certain dissolved salts can precipitate. This is called “self-scaling.” If a brine is injected into the formation to maintain pressure and sweep the oil to the producing wells, there will eventually be a commingling with the formation water. Additional salts may precipitate in the formation or in the wellbore (scale from incompatible waters). Many of these scaling processes can and do occur simultaneously. Scales tend to be mixtures. For example, strontium sulfate is frequently found precipitated together with barium sulfate.
        \nBarite is one of the most common mineral scales in the oilfield and its formation can sequester toxic strontium (Sr) and radium (Ra). 
        \nOur barium and strontium scale remover is, non-toxic, odorless, non-flammable, and non-explosive, with pH ranges from 11 to 12. Application temperature ranges from 40℃ to boiling point. It has strong wettability, permeability and dispersity. It can effectively remove barium strontium scale. There is no secondary pollution after work, and the waste liquid can directly drain into the oil field production water disposal system without flow back handling.
      `,
      "In refinery pipeline, sulfur has been deposited which is challenging job for cleaning. Our product can easily dissolve sulfur and convert it in to solution form which is easily flowable to remove without any corrosion or damage of pipeline.",
      `As brine, oil, and/or gas proceed from the formation to the surface, pressure and temperature change and certain dissolved salts can precipitate. This is called “self-scaling.” If a brine is injected into the formation to maintain pressure and sweep the oil to the producing wells, there will eventually be a commingling with the formation water. Additional salts may precipitate in the formation or in the wellbore (scale from incompatible waters). Many of these scaling processes can and do occur simultaneously. 
        \nOur scale dissolver formulated to remove heat scale, mineral deposits, oxides, and alkaline salt buildup from metal pipelines, wellbores, and other oil and gas equipment.
        `,
      "Our product can dissolve scale which is mixed with crude or wax. It can be solbubilised  both wax & scale  and drain out easily.",
      `Our Acid corrosion inhibitor(ACI) is an organic high molecular weight  amine derivative formulated to protect N-80 steel line. Such corrosive duties are encountered while acid fracturing of Limestone base is done.
      \nOur ACI is used when acid attack such as Hydrochloric acid alone  or mixed with Hydrofluoric acid is of extreme severity with strength of 15% or 20% at temp.120°C,150°C, 175°C and  high pressure`,
      `Down hole colonization of the reservoir has a number of negative impacts. Slime-forming sessile bacteria can block pore throats and reduce the injectivity of water injection wells. Most damaging, however, is contamination with sulfate reducingbacteria (SRB) such as desulfovibrio. These bacteria metabolize the sulfate from surface injection waters into hydrogen sulfide gas. This acid gas level builds over time and causes enhanced corrosion, increased production costs (due to necessary H2S scavenging) and health and safety concerns. These bacteria are extremeophiles and are able to survive in the high salinity, high-pressure, elevated temperatures and moderate pH levels typical of many reservoirs. Once bacterial colonies are established, it is practically impossible to disinfect a reservoir. The only true method to control the down hole environment is to ensure adequate biocide use top side.
        \nDue to the toxicity of many biocides to both the environment and to those handling the products, regulatory restrictions on biocides and their use have become more stringent in recent years.The biocides offered by Navdeep are non-oxidizing surface-active organic types. They disrupt the typical function of the cell by their adsorption onto cell walls. Our biocides are less corrosive to production pipe work. 
        \nOur biocides are Aldehyde type, Amine type and non aldehyde - non amine type  particularly based on Bronopol, Isothiazoline, Quaternary ammonium compounds, Gluteraldehyde and Carbamates. 
        \nSelecting the right biocide depends upon the target organisms to be treated, the regulatory approvals applicable and the type of treatment regime proposed. Many of the biocide chemistries mentioned become inactive once they reach the surface environment and are readily biodegraded to benign metabolic products.
      `,
      "Anti-sludge agents act as colloid stabilisers and were developed to prevent coagulation of unstable colloidal material present in some crude oils.",
      "Acid Emulsifier is an excellent surfactant to emulsify the acids ( Typically 15 wt% Hydrochloric Acid) and light hydrocarbon phase ( crude oil or diesel ). Injection of the acid in this form (acid –in- diesel emulsion ) will minimize acid-rock contact, which will result in the formation of deep worm holes. Emulsifying the acid will increase its viscosity and improve acid distribution in reservoirs.  The foam will flow into the high permeability zones, causing the acid to flow into the light zones. \nThe acid-in-diesel emulsion consists of diesel (continuous phase) Hydrochloric acid (dispersed phase ) and an emulsifier diesel act as a diffusion barrier between the acid and the rock, slowing the reaction rate of the acid with carbonate rock.  This gives the acid the ability to penetrate deeper into the formation by creating wormholes and enhancing well productivity. On high speed stirring, a uniform emulsion stable for 40 mins at 1200C. ",
    ],
  },
  {
    icon: ChemicalIcon5,
    hover_icon: ChemicalIcon5Hover,
    label: "Biocides/ Preservatives",
    description:
      "These Biocides and Preservatives act by controlling the target organism, preventing the deterioration of the product or material.",
    content: "",
    route: "biocides-or-preservatives",
    product_name: [
      "Biocides / Preservatives for water  treatment, paper industry, paints,inks, adhesives,textiles, starch and gums, ceramic Industries.",
      "2-Bromo-2-Nitropropane-1,3-diol (BNPD)",
      "Preservatives for Natural Gum like Guar Gum and TKP",
      "CIT-MIT 1.4 % and combinations",
      "BIT 20%",
      "MBO- N,N’ Methylene Bis (5-Methyl Oxazolidine)",
    ],
    product_content: [
      `Our biocides are effective in a wide range of industrial aqueous-based  products.
      
      •	Synthetic polymer emulsions
      •	Emulation paints
      •	Printing Inks
      •	Metal working fluids
      •	Leather processing solutions
      •	Tape joint compounds
      •	Paper coating compositions
      •	Aqueous mineral  and pigment slurries
      •	Agricultural pesticide  dispersions
      •	Household product
      `,
      "2-Bromo-2-Nitropropane-1,3-diol BNPD (Bronopol)  is an eco – friendly, low toxicity, broad-spectrum antimicrobial agent, used as a preservative. \n\nThe product is effective against wide spectrum of microorganisms like aerobic and anaerobic bacteria especially Sulphate Reducing Bacteria (SRB).",
      "Our product is an Eco-friendly preservative  to    inhibit  the microbial  growth  and enhances  shelf life of Tamrind/Guargum  paste. It  is   a   synergistic   mixture of chemicals  having  activities against   bacterial   and fungal growth. \n\nIt is a broad spectrum biocide at wide pH range from Acidic To Highly Alkaline, specially designed for use as preservative in different grade of  Tamrind / Guargum  powder formulations against microbial spoilage and to prevent the resulting fall in viscosity.",
      "These combinations are for control of a wide range of microbial species, including aerobic bacteria, anaerobic bacteria, algae, yeast and fungi. Control of microbiological populations in industrial water systems is essential to prevent biofouling. In cooling systems, biofouling of heat exchange equipment and tower fill reduces heat transfer efficiency and can force unscheduled shutdowns and extended turnarounds leading to lost production. Biofouling can also damage equipment through microbiologically influenced corrosion (MIC). As a result of these effects, biofouling must be prevents in order for operating units to achieve profitability goals. \nProduct is  consist of mixtures of different Isothiazolones. Compared to single-active, the combination of actives ingredients gives better microbial control at lower dosages. This blend of actives also limits the development of resistant microbial populations and eliminates the need to alternate products to maintain microbiological control.",
      "Benzisothiazoline is a wide spectrum biocide developed for the complete microbiological protection of water based products against spoilage from bacteria, yeast and fungi.",
      "N-N’-methylene bis[5-methyloxazolidine], MBO, is used as a biocide and as a hydrogen sulfide scavenger in oil and gas exploration and processing.",
    ],
  },
  {
    icon: ChemicalIcon6,
    hover_icon: ChemicalIcon6Hover,
    label: "Textile Finishing Chemicals",
    description:
      "Textile finishing chemicals are used to achieve desired effects and aesthetic or functional benefits and are used on fabric after it is manufactured but before it is cut and sewn into garments or made into other things.",
    content: "",
    route: "textile-finishing-chemicals",
    product_name: [
      "DMDHEU based resin with ultralow free formaldehyde",
      "Hydrophilic Finish for 100% Polyester & blended fabrics (Moisture management for Polyester)",
    ],
    product_content: [
      `•	Crease resistant finishing agents are applied to cotton fabrics, viscous rayon & their blends with synthetics for imparting better crease resistant (minimum iron or easy care).
        \n•	They give better crease resistance & low formaldehyde release value on fabric.
        \n•	They give dimensional stability to the fabric. 
        \n•	They are also be used for getting deliberate creases or permanent press on fabric & garments.
        `,
      `•	Hydrophilizing agents are durable, antistatic soil releasing, comfort finishing agent for Polyester and Polyester blended textiles. 
        \n•	They are  also an effective dye bath auxiliary reducing creasing during high temperature dyeing, particularly in jet dyeing machines.
        \n•	They imparts hydrophilicity and softness to the textile. Minimizes static build up, pickup and clinging of air borne dust.
        \n•	They facilitate easy removal of oily and greasy particulate soil. Minimising soil redeposition during washing, avoiding redeposition
        `,
    ],
  },
];
