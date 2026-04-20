// Strategic Ecosystem Mapping: Maternal and Child Health Stakeholders in India

const nodesArray = [
    // --- GOVERNMENTAL & REGULATORY ANCHORS ---
    { id: 'gov_mohfw', label: 'MoHFW', group: 'governance', title: 'Ministry of Health & Family Welfare', desc: 'The central authority implementing the RMNCAH+N strategy and the Janani Suraksha Yojana (JSY).' },
    { id: 'gov_mwcd', label: 'MWCD', group: 'governance', title: 'Ministry of Women and Child Development', desc: 'The anchor ministry for the POSHAN Abhiyaan targeting stunting, under-nutrition, and low birth weight.' },
    { id: 'gov_niti', label: 'NITI Aayog', group: 'governance', title: 'National Institution for Transforming India', desc: 'Responsible for the Aspirational Districts Programme and monitoring POSHAN Abhiyaan metrics.' },
    { id: 'gov_icmr', label: 'ICMR', group: 'governance', title: 'Indian Council of Medical Research', desc: 'The apex body for the formulation and coordination of biomedical research in India.' },
    { id: 'gov_dbt', label: 'DBT', group: 'governance', title: 'Department of Biotechnology', desc: 'Funds and coordinates massive translational biology and maternal clinical research cohorts.' },
    { id: 'gov_anrf', label: 'ANRF', group: 'governance', title: 'Anusandhan National Research Foundation', desc: 'The newly established apex body providing extramural R&D funding for basic and applied science.' },
    { id: 'gov_psa', label: 'Office of PSA', group: 'governance', title: 'Office of the Principal Scientific Adviser', desc: 'Formulates and coordinates major inter-ministerial Science & Technology missions, including healthcare AI.' },
    { id: 'gov_meity', label: 'MeitY', group: 'governance', title: 'Ministry of Electronics and Information Technology', desc: 'Provides the critical digital infrastructure required for national health tracking systems.' },
    { id: 'reg_cdsco', label: 'DCGI / CDSCO', group: 'regulatory', title: 'Central Drugs Standard Control Organisation', desc: 'The National Regulatory Authority overseeing clinical trials and pediatric vaccine approvals.' },
    { id: 'com_midac', label: 'MIDAC', group: 'commercializer', title: 'Medical Innovations Development Acceleration Council', desc: 'A Section 8 company set up to facilitate the commercialization of medical intellectual property.' },

    // --- PHILANTHROPIC & SOVEREIGN FUNDERS ---
    { id: 'fun_bmgf', label: 'Gates Foundation', group: 'funder', title: 'Bill & Melinda Gates Foundation', desc: 'A massive-scale primary funder of MCH technical assistance, clinical research, and structural capacity.' },
    { id: 'tech_wadhwani', label: 'Wadhwani AI', group: 'tech_partner', title: 'Wadhwani Institute for Artificial Intelligence', desc: 'Develops AI-based solutions for newborn anthropometry and integrates into telemedicine.' },
    { id: 'tech_koita', label: 'Koita Foundation', group: 'tech_partner', title: 'Koita Foundation', desc: 'Drives digital health capacity building, establishing dedicated MCH digital care centers.' },
    { id: 'fun_reliance', label: 'Reliance Foundation', group: 'funder', title: 'Reliance Foundation', desc: 'Conducts massive MCH outreach and co-funds digital monitoring during labor and delivery via ASMAN.' },
    { id: 'fun_tata', label: 'TATA Trusts', group: 'funder', title: 'Tata Trusts', desc: 'Funds extensive nutrition and maternal health programs, deeply backing data analytics.' },
    { id: 'fun_piramal', label: 'Piramal Foundation', group: 'funder', title: 'Piramal Foundation', desc: 'Focuses on executing health improvements directly within Aspirational Districts.' },
    { id: 'fun_novo', label: 'Novo Nordisk Foundation', group: 'funder', title: 'Novo Nordisk Foundation', desc: 'Supports MCH by funding global micronutrient composition studies for pregnant/lactating women (MoMS).' },
    { id: 'fun_jica', label: 'JICA', group: 'funder', title: 'Japan International Cooperation Agency', desc: 'Provides ODA loans to physically upgrade extensive maternal healthcare infrastructure.' },
    { id: 'fun_eib', label: 'EIB', group: 'funder', title: 'European Investment Bank', desc: 'Finances gender-focused climate and microfinance projects intersecting with maternal economic stability.' },
    { id: 'fun_gic', label: 'GIC', group: 'funder', title: 'Government of Singapore Investment Corporation', desc: 'Provides the massive private capital backbone necessary for funding tertiary Asian MCH hospital chains.' },

    // --- NATIONAL RESEARCH & ACADEMIC ECOSYSTEM ---
    { id: 'res_thsti', label: 'THSTI', group: 'research_academic', title: 'Translational Health Science and Technology Institute', desc: 'Leads deep clinical MCH research, notably coordinating the GARBH-Ini multidimensional pregnancy cohort.' },
    { id: 'res_nirrch', label: 'ICMR-NIRRCH', group: 'research_academic', title: 'National Institute for Research in Reproductive and Child Health', desc: 'An ICMR institute conducting critical field research on tribal maternal health and nutrition.' },
    { id: 'res_nirdh', label: 'ICMR-NIRDH', group: 'research_academic', title: 'National Institute for Research in Digital Health', desc: 'Provides biostatistics and data science capabilities for analyzing large-scale MCH and immunization sets.' },
    { id: 'res_nin', label: 'ICMR-NIN', group: 'research_academic', title: 'National Institute of Nutrition', desc: 'Conducts fundamental research establishing the critical dietary evidence base for the POSHAN Abhiyaan.' },
    { id: 'res_cmc', label: 'CMC Vellore', group: 'research_academic', title: 'Christian Medical College Vellore', desc: 'Engaged in cutting-edge MCH research, vaccine trials, and localized tribal maternal health interventions.' },
    { id: 'res_iit_madras', label: 'IIT Madras CeRAI', group: 'research_academic', title: 'Centre for Responsible AI, Indian Institute of Technology Madras', desc: 'Builds responsible, explainable AI risk-prediction models parsing maternal health data.' },
    { id: 'res_iiit_delhi', label: 'IIIT Delhi', group: 'research_academic', title: 'Indraprastha Institute of Information Technology Delhi', desc: 'Develops applied NLP chatbots for rural maternal queries and integrates into national AI/ML networks.' },
    { id: 'res_ashoka', label: 'Ashoka Univ CSBC', group: 'research_academic', title: 'Centre for Social and Behaviour Change, Ashoka University', desc: 'Applies behavioral economics to design campaigns improving Iron and Folic Acid uptake in pregnancies.' },
    { id: 'res_instem', label: 'InSTEM (WoRtH)', group: 'research_academic', title: 'Institute for Stem Cell Science and Regenerative Medicine', desc: 'Develops stem cell-based organoid models to research female reproductive health.' },

    // --- GLOBAL COLLABORATORS ---
    { id: 'glo_who', label: 'WHO', group: 'global', title: 'World Health Organization', desc: 'Provides definitive global health guidelines and pediatric emergency use benchmarks.' },
    { id: 'glo_singapore', label: 'Singapore NRF/A*STAR', group: 'global', title: 'National Research Foundation & A*STAR', desc: 'Singapore\'s premier science agencies driving joint synthetic biology and AI diagnostic research.' },
    { id: 'glo_drc', label: 'DRC Ministry of Health', group: 'global', title: 'Ministry of Public Health, Democratic Republic of Congo', desc: 'A beneficiary of South-South cooperation actively importing India\'s maternal and child health paradigms.' }
];

const edgesArray = [
    // --- GOVERNANCE & REGULATORY TIES ---
    { from: 'gov_mohfw', to: 'tech_wadhwani', label: 'partners_with', proof: 'MoHFW partners directly with Wadhwani AI to deploy mobile-based newborn anthropometry into the national health systems. <a href="https://www.wadhwaniai.org/programs/shishu-maapan" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_mwcd', to: 'gov_mohfw', label: 'shares_data', proof: 'MWCD shares massive national data tracking responsibilities, such as the Mother and Child Protection (MCP) card, jointly with MoHFW. <a href="https://www.niti.gov.in/sites/default/files/2020-02/POSHAN_Abhiyaan_first_progress_report_6_Feb_2019.pdf" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_mwcd', to: 'gov_niti', label: 'collaborates_for_monitoring', proof: 'MWCD coordinates deeply with NITI Aayog, relying on the think tank to monitor core POSHAN Abhiyaan metrics. <a href="https://www.niti.gov.in/sites/default/files/2020-02/POSHAN_Abhiyaan_first_progress_report_6_Feb_2019.pdf" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_icmr', to: 'res_nirrch', label: 'governs', proof: 'ICMR directly governs NIRRCH to conduct specialized field research on reproductive vectors. <a href="https://nirrrch.res.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_icmr', to: 'res_nirdh', label: 'governs', proof: 'ICMR governs NIRDH to apply statistical sciences to national immunization repositories. <a href="https://nirdh.icmr.org.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_dbt', to: 'res_thsti', label: 'primary_funder', proof: 'DBT operates as the primary sovereign funder bankrolling THSTI’s massive GARBH-Ini maternal cohort. <a href="https://thsti.res.in/newthsti/en/garbh-ini" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_anrf', to: 'gov_icmr', label: 'collaborates_on_MAHA', proof: 'ANRF collaborates closely with ICMR to fund the MAHA MedTech Mission. <a href="https://www.anrfonline.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_psa', to: 'res_iiit_delhi', label: 'coordinates_AI_mission', proof: 'The PSA coordinates IIIT Delhi within its expansive inter-ministerial AI in healthcare network. <a href="https://www.psa.gov.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_meity', to: 'gov_mwcd', label: 'supports_digital_tracker', proof: 'MeitY provides the structural backbone securing MWCD’s massive POSHAN Tracker application. <a href="https://www.poshantracker.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_meity', to: 'gov_mohfw', label: 'supports_digital_telemedicine', proof: 'MeitY hosts and maintains the underlying architecture for the MoHFW eSanjeevani platforms. <a href="https://esanjeevani.mohfw.gov.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'reg_cdsco', to: 'glo_who', label: 'coordinates_standards', proof: 'DCGI strictly coordinates with WHO benchmarks for emergency use listings of novel pediatric vaccines. <a href="https://cdsco.gov.in/opencms/opencms/en/About-us/Introduction/" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_icmr', to: 'com_midac', label: 'establishes_IP_vehicle', proof: 'ICMR specifically established MIDAC to legally ferry government lab intellectual property to private commercialization. <a href="https://patentmitra.icmr.org.in/static/pdf/Patent%20Mitra_Launch%20Report.pdf" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },

    // --- FUNDER INTERSECTIONS ---
    { from: 'fun_bmgf', to: 'gov_icmr', label: 'co_funds_fellowships', proof: 'BMGF formally signed a Letter of Agreement with ICMR to co-fund specialized maternal and child health clinical fellowships. <a href="https://www.icmr.gov.in/international-collaboration-of-icmr" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_bmgf', to: 'gov_dbt', label: 'grand_challenges', proof: 'BMGF operates the Grand Challenges India fund hand-in-hand with DBT via a $50M MCH and nutrition pledge. <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=1831861" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_bmgf', to: 'gov_mwcd', label: 'technical_assistance', proof: 'BMGF systematically provides MWCD with high-level technical delivery support to meet strict maternal nutrition goals. <a href="https://www.gatesfoundation.org/our-work/places/india/health" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_bmgf', to: 'gov_anrf', label: 'collaborates_on_MAHA', proof: 'BMGF and ANRF jointly fund the MAHA MedTech Mission to ensure affordable indigenous maternal device manufacturing. <a href="https://www.anrfonline.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_reliance', to: 'fun_bmgf', label: 'co_funds_ASMAN', proof: 'Reliance Foundation co-funds the ASMAN alliance directly with the Gates Foundation to securely monitor labor cases digitally. <a href="https://reliancefoundation.org" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_tata', to: 'fun_bmgf', label: 'co_funds_ASMAN', proof: 'Tata Trusts partners alongside BMGF and Reliance into the ASMAN pooled fund. <a href="https://reliancefoundation.org" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_tata', to: 'gov_niti', label: 'analytics_support', proof: 'TATA Trusts actively underwrites NITI Aayog’s Monitoring and Data Analytics Cell for POSHAN evaluation. <a href="https://niti.gov.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_piramal', to: 'gov_niti', label: 'implementation_partner', proof: 'Piramal Foundation operates as the flagship boots-on-the-ground implementation ally for NITI’s Aspirational Districts parameters. <a href="https://niti.gov.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_bmgf', to: 'res_thsti', label: 'research_grant', proof: 'BMGF provides direct extramural capital accelerating THSTI’s localized maternal cohort studies. <a href="https://thsti.res.in/newthsti/en/garbh-ini" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_bmgf', to: 'res_instem', label: 'research_grant', proof: 'BMGF finances InSTEM’s WoRtH program examining non-hormonal female reproductive vectors. <a href="https://www.gatesfoundation.org/our-work/places/india/health" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_jica', to: 'gov_mohfw', label: 'infrastructure_ODA', proof: 'JICA directly subsidizes massive state-level upgrades, like Chennai’s Institute of Child Health, coordinating inside MoHFW frameworks. <a href="https://www.jica.go.jp/english/index.html" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'fun_eib', to: 'fun_bmgf', label: 'microfinance_partnership', proof: 'EIB deployed a €30 million microfinance instrument alongside the Gates Foundation deliberately empowering female health entrepreneurs. <a href="https://www.gatesfoundation.org/ideas/media-center/press-releases/2024/04/eib-women-access-capital" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },

    // --- RESEARCH & ACADEMIC BACKBONE ---
    { from: 'res_nin', to: 'gov_mwcd', label: 'provides_evidence_base', proof: 'NIN’s core dietary research forms the immutable clinical foundation upon which MWCD architects the entire POSHAN Abhiyaan. <a href="https://nin.res.in/newsletter/Sep_2025_Newsletter.pdf" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'res_iit_madras', to: 'res_thsti', label: 'analyzes_GARBH-Ini', proof: 'IIT Madras CeRAI applies advanced risk-prediction algorithms explicitly against THSTI\'s sprawling GARBH-Ini pregnancy datasets. <a href="https://thsti.res.in/newthsti/en/garbh-ini" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'res_instem', to: 'gov_dbt', label: 'primary_funder', proof: 'InSTEM operates heavily under DBT sponsorship to advance complex female stem cell science methodologies. <a href="https://dbtindia.gov.in" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },

    // --- GLOBAL SYNERGY ---
    { from: 'glo_who', to: 'gov_mohfw', label: 'provides_guidelines', proof: 'The WHO maintains an active directive channel to MoHFW enforcing supreme international safety baselines. <a href="https://who.int/india" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'glo_singapore', to: 'gov_dbt', label: 'joint_research_MoU', proof: 'Singaporean NRF/A*STAR executed active trilateral MoUs with DBT financing rapid synthetic biology and AI diagnostic incubation. <a href="https://spap.jst.go.jp/investigation/downloads/2024_rr_02_en.pdf" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' },
    { from: 'gov_mohfw', to: 'glo_drc', label: 'transfers_knowledge', proof: 'Under South-South cooperation, India actively transfers its deeply mature community ASHA paradigms straight to DRC frontline planners. <a href="https://m2m.org/2025/09/12/mothers2mothers-in-drc/" target="_blank" style="color:#d97757; text-decoration:underline;">[Source]</a>' }
];

// Dynamically assign hierarchical levels to mimic a neural network (Left to Right flow)
const levelMap = {
    'funder': 0, 'global': 0,
    'governance': 1, 'regulatory': 1,
    'tech_partner': 2, 'commercializer': 2,
    'research_academic': 3
};

nodesArray.forEach(n => {
    n.level = levelMap[n.group] !== undefined ? levelMap[n.group] : 4;
});
