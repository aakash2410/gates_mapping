// Strategic Ecosystem Mapping of Stakeholders in India's Healthcare Domain

const nodesArray = [
    // --- GOVERNANCE, POLICY & REGULATORY ---
    { id: 'gov_goi', label: 'GoI', group: 'governance', title: 'Government of India', desc: 'Central coordinating entity for national health initiatives.' },
    { id: 'gov_mohfw', label: 'MoHFW', group: 'governance', title: 'Ministry of Health and Family Welfare', desc: 'Implements national clinical programs.' },
    { id: 'gov_psa', label: 'Office of PSA', group: 'governance', title: 'Office of the Principal Scientific Adviser', desc: 'Supports policy formulation and chairs the Executive Council of ANRF.' },
    { id: 'gov_anrf', label: 'ANRF', group: 'governance', title: 'Anusandhan National Research Foundation', desc: 'Provides extramural funding to execute the MAHA MedTech Mission.' },
    { id: 'gov_icmr', label: 'ICMR', group: 'governance', title: 'Indian Council of Medical Research', desc: 'Manages a vast network of specialized biomedical research.' },
    { id: 'com_midac', label: 'MIDAC', group: 'commercializer', title: 'Medical Innovations Development Acceleration Council', desc: 'A Section 8 company established to manage IP and facilitate tech transfer.' },
    { id: 'res_nirdh', label: 'ICMR-NIRDH', group: 'governance', title: 'National Institute for Research in Digital Health', desc: 'Oversees health data analytics and the evaluation of AI-enabled health tools.' },
    { id: 'gov_dbt', label: 'DBT', group: 'governance', title: 'Department of Biotechnology', desc: 'Funds translational biotechnology research.' },
    { id: 'gov_meity', label: 'MeitY', group: 'governance', title: 'Ministry of Electronics and Information Technology', desc: 'Provides digital infrastructure and registry frameworks.' },
    { id: 'gov_csir', label: 'CSIR', group: 'governance', title: 'Council of Scientific and Industrial Research', desc: 'Contributes through chemical and industrial research.' },
    { id: 'reg_dcgi', label: 'DCGI', group: 'regulatory', title: 'Drugs Controller General of India', desc: 'Manages clinical trial approvals and aligns regulatory pathways.' },
    { id: 'reg_tag', label: 'Technical Advisory Groups', group: 'regulatory', title: 'Independent Expert Committees', desc: 'Monitor trial safety and provide data to shape national immunization protocols.' },
    { id: 'reg_dsmb', label: 'DSMB', group: 'regulatory', title: 'Data and Safety Monitoring Boards', desc: 'Monitor clinical trials ensuring absolute safety.' },

    // --- PHILANTHROPY, SOVEREIGN CAPITAL & GLOBAL SYNERGY ---
    { id: 'fun_bmgf', label: 'Gates Foundation', group: 'funder', title: 'Bill & Melinda Gates Foundation', desc: 'Operates through its internal ICO Teams to execute complex partnerships.' },
    { id: 'fun_novo', label: 'Novo Nordisk', group: 'funder', title: 'Novo Nordisk Foundation', desc: 'Funds the Evidence for AI in Health (EVAH) initiative.' },
    { id: 'fun_eib', label: 'EIB', group: 'funder', title: 'European Investment Bank', desc: 'Deploys microfinance targeting women\'s economic and health empowerment.' },
    { id: 'fun_tata', label: 'TATA Trusts', group: 'funder', title: 'Tata Trusts', desc: 'Collaborates with GoI on the POSHAN Abhiyaan.' },
    { id: 'gov_niti', label: 'NITI Aayog', group: 'governance', title: 'National Institution for Transforming India', desc: 'A driver of Aspirational Districts and POSHAN Abhiyaan.' },
    { id: 'fun_piramal', label: 'Piramal Foundation', group: 'funder', title: 'Piramal Foundation', desc: 'Drives the Aspirational Districts program.' },
    { id: 'fun_reliance', label: 'Reliance Foundation', group: 'funder', title: 'Reliance Foundation', desc: 'Partners with TATA and Gates Foundation on the ASMAN project.' },
    { id: 'fun_koita', label: 'Koita Foundation', group: 'funder', title: 'Koita Foundation', desc: 'Establishes specialized digital health centres inside academic hubs.' },
    { id: 'fun_wadhwani', label: 'Wadhwani Foundation', group: 'funder', title: 'Wadhwani Foundation', desc: 'Integrates AI-driven systems into telemedicine.' },
    { id: 'fun_paa', label: 'Philanthropy Asia Alliance', group: 'funder', title: 'Philanthropy Asia Alliance Community', desc: 'A regional aggregator for massive sustainable climate-health projects.' },
    { id: 'glo_wef', label: 'WEF', group: 'global', title: 'World Economic Forum', desc: 'Funds and recognizes sustainable projects globally.' },
    { id: 'glo_nus', label: 'NUS', group: 'global', title: 'National University of Singapore', desc: 'Academic collaborator on genomic detection.' },
    { id: 'glo_nrf', label: 'Singapore NRF', group: 'global', title: 'National Research Foundation, Singapore', desc: 'Co-develops diagnostic tech and synthetic biology.' },
    { id: 'glo_astar', label: 'A*STAR DxD Hub', group: 'global', title: 'Agency for Science, Technology and Research', desc: 'Accelerates diagnostic tech development.' },
    { id: 'fun_jica', label: 'JICA', group: 'funder', title: 'Japan International Cooperation Agency', desc: 'Provides ODA loans for upgrading tertiary healthcare.' },
    { id: 'fun_gic', label: 'GIC', group: 'funder', title: 'Government of Singapore Investment Corporation', desc: 'Invests in India\'s private healthcare infrastructure.' },
    { id: 'glo_who', label: 'WHO', group: 'global', title: 'World Health Organization', desc: 'Sets global standards for emergency usage and trials.' },
    { id: 'glo_drc', label: 'DRC', group: 'global', title: 'Democratic Republic of Congo', desc: 'Adapts community health worker frameworks.' },
    { id: 'glo_lmic', label: 'LMICs', group: 'global', title: 'Low and Middle-Income Countries', desc: 'Knowledge exchange and adaptation of healthcare pipelines.' },

    // --- ACADEMIC & RESEARCH HUBS ---
    { id: 'res_thsti', label: 'THSTI', group: 'research_academic', title: 'Translational Health Science and Technology Institute', desc: 'Conducts critical maternal and child health research.' },
    { id: 'res_instem', label: 'InSTEM', group: 'research_academic', title: 'Institute for Stem Cell Science and Regenerative Medicine', desc: 'Conducts deep reproductive biology research.' },
    { id: 'res_aiims_patna', label: 'AIIMS Patna', group: 'research_academic', title: 'All India Institute of Medical Sciences Patna', desc: 'Clinical site for remote labor monitoring research.' },
    { id: 'res_iit_bombay', label: 'IIT Bombay', group: 'research_academic', title: 'Indian Institute of Technology Bombay', desc: 'Hosts specialized digital health capacity centres.' },
    { id: 'res_ashoka', label: 'Ashoka Univ', group: 'research_academic', title: 'Ashoka University', desc: 'Houses the Centre for Social and Behaviour Change (CSBC).' },
    { id: 'res_nirt', label: 'ICMR-NIRT', group: 'research_academic', title: 'National Institute for Research in Tuberculosis', desc: 'Validated specific AI health implementations.' },
    { id: 'res_iisc', label: 'IISc', group: 'research_academic', title: 'Indian Institute of Science', desc: 'Established MIDAS India medical imaging datasets.' },
    { id: 'res_iit_madras', label: 'IIT Madras CeRAI', group: 'research_academic', title: 'Centre for Responsible AI, IIT Madras', desc: 'Applies AI to the GARBH-Ini maternal health datasets.' },
    { id: 'res_iiit_delhi', label: 'IIIT Delhi', group: 'research_academic', title: 'Indraprastha Institute of Information Technology Delhi', desc: 'Collaborates on AI and machine learning networks in healthcare.' },
    { id: 'res_cmc', label: 'CMC Vellore', group: 'research_academic', title: 'Christian Medical College Vellore', desc: 'Conducts massive Phase III clinical trials including ROTAVAC.' },
    { id: 'res_nin', label: 'NIN', group: 'research_academic', title: 'National Institute of Nutrition', desc: 'Collaborates to improve dietary environments.' },

    // --- HEALTH-TECH STARTUPS ---
    { id: 'tech_wadhwani', label: 'Wadhwani AI', group: 'tech_partner', title: 'Wadhwani Institute for Artificial Intelligence', desc: 'Integrates AI-driven support specifically to eSanjeevani platforms.' },
    { id: 'tech_healthplix', label: 'HealthPlix', group: 'tech_partner', title: 'HealthPlix', desc: 'Provides an AI-powered Electronic Medical Records (EMR) platform shaping digital standards.' },
    { id: 'tech_sigtuple', label: 'SigTuple', group: 'tech_partner', title: 'SigTuple', desc: 'Developed the AI100 platform to automate microscopic analysis.' },
    { id: 'tech_brainsight', label: 'BrainSightAI', group: 'tech_partner', title: 'BrainSightAI', desc: 'Develops AI-powered brain mapping products with DCGI software-as-a-medical-device certification.' },
    { id: 'tech_niramai', label: 'Niramai', group: 'tech_partner', title: 'Niramai Health Analytix', desc: 'Utilizes thermal mapping and AI for non-invasive breast cancer screening.' },
    { id: 'tech_qure', label: 'Qure.ai', group: 'tech_partner', title: 'Qure.ai', desc: 'Deploys deep learning for automated radiology interpretation regionally.' },

    // --- DOMAIN EXPERTS / CONSULTANTS ---
    { id: 'exp_swati', label: 'Dr. Swati Bhardwaj', group: 'expert', title: 'Dr. Swati Bhardwaj', desc: 'Technical Advisor for Nutrition at Resolve to Save Lives.' },
    { id: 'exp_ravi', label: 'Ravi Kumar AV', group: 'expert', title: 'Ravi Kumar AV', desc: 'Senior Technical Advisor linking systems expertise.' },
    
    // --- CONSULTING & GLOBAL ORGS (EXPERT AFFILIATIONS) ---
    { id: 'com_pwc', label: 'PwC India', group: 'commercializer', title: 'PricewaterhouseCoopers India', desc: 'Provides massive management consulting and deployment architectures.' },
    { id: 'com_kpmg', label: 'KPMG', group: 'commercializer', title: 'KPMG India', desc: 'Provides systemic healthcare ecosystem consulting.' },
    { id: 'com_deloitte', label: 'Deloitte', group: 'commercializer', title: 'Deloitte', desc: 'Consulting powerhouse optimizing healthcare market assessments.' },
    { id: 'glo_unicef', label: 'UNICEF', group: 'global', title: 'United Nations Children\'s Fund', desc: 'Global agency pushing foundational nutrition and health metrics.' },
    { id: 'glo_wfp', label: 'WFP', group: 'global', title: 'World Food Programme', desc: 'United Nations agency addressing food security and nutrition.' },
    { id: 'gov_poshan', label: 'POSHAN Alliance', group: 'governance', title: 'POSHAN Alliance', desc: 'Centralized coalition orchestrating national structural nutrition grids.' },
    { id: 'gov_gujarat', label: 'Govt of Gujarat', group: 'governance', title: 'Government of Gujarat', desc: 'State-level governance node orchestrating local health departments.' },
    { id: 'res_phfi', label: 'PHFI', group: 'research_academic', title: 'Public Health Foundation of India', desc: 'Apex public-private initiative driving public health research.' },
    { id: 'glo_find', label: 'FIND', group: 'global', title: 'Foundation for Innovative New Diagnostics', desc: 'Global alliance accelerating the development and delivery of essential diagnostics.' },
    { id: 'tech_dure', label: 'Dure Tech', group: 'tech_partner', title: 'Dure Technologies', desc: 'Builds digital health and AI platform integrations.' },
    { id: 'tech_khushibaby', label: 'Khushi Baby', group: 'tech_partner', title: 'Khushi Baby', desc: 'Deploying robust community health analytics platforms.' },
    
    // --- UNLINKED / EXPLORER-ONLY ENTITIES ---
    { id: 'tech_cloudphysician', label: 'Cloudphysician', group: 'tech_partner', title: 'Cloudphysician', desc: 'Smart tele-ICU network effectively multiplying intensive care access (Archived Connection).' },
    { id: 'res_artpark', label: 'ARTPARK', group: 'research_academic', title: 'AI & Robotics Technology Park', desc: 'Aggregates massive nationwide medical imaging datasets specifically tailored for Indian diversity (Archived Connection).' },
    { id: 'res_iiit_b', label: 'IIIT-B', group: 'research_academic', title: 'International Institute of Information Technology Bangalore', desc: 'Supports and designs highly open-source digital health architectures (Archived Connection).' },
    { id: 'res_iit_gauhati', label: 'IIT Gauhati', group: 'research_academic', title: 'Indian Institute of Technology Guwahati', desc: 'Leads complex regional MedTech industrial instrument design architectures (Archived Connection).' },
    { id: 'res_kgmu', label: 'KGMU', group: 'research_academic', title: 'King George’s Medical University', desc: 'An immense tertiary care network acting as a massive clinical trial validation ground (Archived Connection).' },
    { id: 'res_gmc', label: 'GMC', group: 'research_academic', title: 'Government Medical Colleges', desc: 'State-run academic medical hospitals vital for localized implementation and mass case validation (Archived Connection).' },
    
    // Unlinked Experts
    { id: 'exp_ayushi', label: 'Ayushi Sharma', group: 'expert', title: 'Ayushi Manju Sharma', desc: 'DPI Partnership Lead actively brokering massive Digital Public Good infrastructure deployments.' },
    { id: 'exp_deepmala', label: 'Deepmala Tiwari', group: 'expert', title: 'Deepmala Tiwari', desc: 'Management logic expert bridging public health theory and actionable technology deployments.' },
    { id: 'exp_jyoti', label: 'Jyoti Yadav', group: 'expert', title: 'Jyoti Yadav', desc: 'High-level Management Consultant providing tactical deployments to fuse policy with private capability.' },
    { id: 'exp_saranya', label: 'Dr. Saranya Hariharan', group: 'expert', title: 'Dr. Saranya Hariharan', desc: 'Public health framework consultant shaping structural deployments inside leading advisory networks.' },
    { id: 'exp_yogita', label: 'Yogita Srivastava', group: 'expert', title: 'Yogita Srivastava', desc: 'Specialized Digital Health Consultant outlining optimal deployment mechanics for state machinery.' },
    { id: 'exp_manjot', label: 'Manjot Kaur', group: 'expert', title: 'Manjot Kaur', desc: 'Public Health Specialist engaged by major foundations to construct and assess vast system strengthenings.' },
    { id: 'exp_ipbhagwat', label: 'I.P. Bhagwat', group: 'expert', title: 'I.P. Bhagwat', desc: 'Dedicated consultant strictly evaluating novel nutritional and nutrient intake implementations.' },
    { id: 'exp_rigveda', label: 'Rigveda Kadam', group: 'expert', title: 'Rigveda Kadam', desc: 'Accelerates specialized AI diagnostics pipelines via direct consulting for MedTech deployments.' },
    { id: 'exp_neha', label: 'Neha Ojha', group: 'expert', title: 'Neha Ojha', desc: 'Project coordinator expertly managing digital platform alignment across disparate health systems.' },
    { id: 'exp_khyati', label: 'Khyati Chauhan', group: 'expert', title: 'Khyati Chauhan', desc: 'Direct embedded State Consultant executing complex health protocols inside localized government nodes.' },
    { id: 'exp_kunal', label: 'Kunal Bhardwaj', group: 'expert', title: 'Kunal Bhardwaj', desc: 'Brings strategic growth evaluation tied precisely to immense public health foundation initiatives.' },
    { id: 'exp_meeta', label: 'Meeta Mathur', group: 'expert', title: 'Meeta Mathur', desc: 'Provides global insight and tactical deployment analysis spanning massive regional nutrition distributions.' },
    { id: 'exp_srinidhi', label: 'Srinidhi Koya', group: 'expert', title: 'Srinidhi Koya', desc: 'Analytics Officer tracking structural analytics inside localized community healthcare startups.' }
];

const edgesArray = [
    // Governance
    { from: 'gov_goi', to: 'gov_mohfw', label: 'coordinates', proof: 'The GoI functions as the central coordinating entity for MoHFW to implement national clinical programs.' },
    { from: 'gov_psa', to: 'gov_anrf', label: 'chairs', proof: 'The PSA chairs the Executive Council of ANRF.' },
    { from: 'gov_anrf', to: 'gov_icmr', label: 'collaborates', proof: 'ANRF collaborates directly with ICMR to execute the MAHA MedTech Mission.' },
    { from: 'gov_anrf', to: 'fun_bmgf', label: 'collaborates', proof: 'ANRF collaborates with the Gates Foundation to execute the MAHA MedTech Mission.' },
    { from: 'gov_icmr', to: 'com_midac', label: 'established', proof: 'ICMR established MIDAC as a Section 8 company to manage intellectual property and tech transfer.' },
    { from: 'gov_icmr', to: 'res_nirdh', label: 'established', proof: 'ICMR established NIRDH to oversee health data analytics and evaluate AI-enabled tools.' },
    { from: 'gov_dbt', to: 'res_thsti', label: 'funds', proof: 'DBT is the primary funding body for THSTI.' },
    { from: 'gov_dbt', to: 'res_instem', label: 'funds', proof: 'DBT funds reproductive biology research conducted by InSTEM.' },
    { from: 'reg_dcgi', to: 'glo_who', label: 'aligns', proof: 'DCGI aligns its Emergency Use Listings with global standards set by the WHO.' },
    { from: 'reg_tag', to: 'reg_dcgi', label: 'monitors', proof: 'Technical Advisory Groups provide clinical oversight monitoring trial safety.' },
    { from: 'reg_tag', to: 'gov_mohfw', label: 'shapes_protocols', proof: 'Technical Advisory Groups provide critical efficacy data to shape national immunization protocols.' },
    { from: 'reg_dsmb', to: 'reg_dcgi', label: 'monitors', proof: 'Data and Safety Monitoring Boards monitor clinical trials for safety.' },
    { from: 'reg_dsmb', to: 'gov_mohfw', label: 'shapes_protocols', proof: 'Data and Safety Monitoring Boards provide efficacy data to shape national immunization protocols.' },

    // Philanthropy & Global Collaborations
    { from: 'fun_bmgf', to: 'gov_dbt', label: 'co_funds', proof: 'The Gates Foundation co-funds the Grand Challenges India initiative with DBT.' },
    { from: 'fun_bmgf', to: 'gov_icmr', label: 'funds_fellowships', proof: 'The Gates Foundation funds clinical fellowships with ICMR.' },
    { from: 'fun_bmgf', to: 'fun_novo', label: 'collaborates', proof: 'The Gates Foundation collaborates with Novo Nordisk to fund the EVAH initiative.' },
    { from: 'fun_bmgf', to: 'fun_eib', label: 'partners', proof: 'The Gates Foundation partners with EIB to deploy microfinance targeting women\'s health empowerment.' },
    { from: 'fun_bmgf', to: 'res_aiims_patna', label: 'funded', proof: 'The Gates Foundation funded a grant at AIIMS Patna to assess remote labor monitoring.' },
    { from: 'fun_tata', to: 'gov_niti', label: 'collaborates', proof: 'TATA collaborates directly with the GoI\'s NITI Aayog to support the Monitoring and Data Analytics Cell for POSHAN Abhiyaan.' },
    { from: 'fun_piramal', to: 'gov_niti', label: 'partners', proof: 'Piramal Foundation partners with NITI Aayog to drive the Aspirational Districts program.' },
    { from: 'fun_reliance', to: 'fun_tata', label: 'partners', proof: 'Reliance partners with TATA and Gates Foundation to fund the ASMAN project.' },
    { from: 'fun_reliance', to: 'fun_bmgf', label: 'partners', proof: 'Reliance partners with Gates Foundation to fund the ASMAN digitally monitoring project.' },
    { from: 'fun_koita', to: 'res_iit_bombay', label: 'partners', proof: 'Koita Foundation drives digital health capacity by establishing specialized centres in partnership with IIT Bombay.' },
    { from: 'fun_koita', to: 'res_ashoka', label: 'partners', proof: 'Koita Foundation establishes specialized centres in partnership with Ashoka University.' },
    { from: 'fun_wadhwani', to: 'gov_mohfw', label: 'partners', proof: 'Wadhwani Foundation partners with MoHFW to integrate AI-driven decision support into eSanjeevani.' },
    { from: 'tech_wadhwani', to: 'gov_mohfw', label: 'partners', proof: 'Wadhwani AI Global partners with MoHFW to integrate clinical decision systems.' },
    { from: 'res_nirt', to: 'tech_wadhwani', label: 'validated_tech', proof: 'The AI implementation of Wadhwani AI was validated through testing by institutions including NIRT.' },
    { from: 'glo_nrf', to: 'gov_dbt', label: 'collaborates', proof: 'Singapore\'s NRF maintains collaborations with DBT to co-develop diagnostic tech.' },
    { from: 'glo_astar', to: 'gov_dbt', label: 'collaborates', proof: 'A*STAR DxD Hub maintains collaborations with DBT to co-develop synthetic biology.' },
    { from: 'fun_jica', to: 'gov_goi', label: 'provides_ODA', proof: 'JICA provides Official Development Assistance loans to the GoI for upgrading tertiary healthcare delivery.' },
    { from: 'fun_paa', to: 'glo_wef', label: 'collaborates', proof: 'Philanthropy Asia Alliance Community collaborates with the WEF to fund sustainable climate-health projects.' },
    { from: 'fun_paa', to: 'glo_nus', label: 'collaborates', proof: 'Philanthropy Asia Alliance collaborates with NUS on genomic detection for infectious diseases.' },
    { from: 'glo_drc', to: 'gov_mohfw', label: 'adapts', proof: 'The DRC adapts community health worker frameworks from Indian models to combat resource deficits.' },

    // Academic and Health-Tech Start-up Integrations
    { from: 'res_iisc', to: 'gov_icmr', label: 'established_MOU', proof: 'IISc established a Memorandum of Understanding with ICMR to create MIDAS India.' },
    { from: 'res_iit_madras', to: 'res_thsti', label: 'collaborates', proof: 'IIT Madras (CeRAI) collaborates with THSTI to apply machine learning to GARBH-Ini datasets.' },
    { from: 'res_iiit_delhi', to: 'gov_icmr', label: 'collaborates', proof: 'IIIT Delhi collaborates with ICMR on AI and machine learning networks in healthcare.' },
    { from: 'res_cmc', to: 'gov_mohfw', label: 'coordinates_trials', proof: 'CMC Vellore conducts Phase III clinical trials in coordination with government departments like MoHFW.' },
    { from: 'res_cmc', to: 'gov_icmr', label: 'coordinates_trials', proof: 'CMC Vellore conducts trials like the ROTAVAC vaccine in coordination with ICMR networks.' },
    { from: 'tech_healthplix', to: 'res_nirdh', label: 'collaborates', proof: 'HealthPlix leadership collaborates directly with the Director of NIRDH on national digital innovation panels.' },
    { from: 'tech_sigtuple', to: 'gov_icmr', label: 'collaborates', proof: 'SigTuple\'s AI100 deployment required collaboration with the ICMR ecosystem to validate hardware-software integration.' },
    { from: 'tech_brainsight', to: 'reg_dcgi', label: 'certified_by', proof: 'BrainSightAI received software-as-a-medical-device certification directly from the DCGI (CDSCO).' },

    // Experts
    { from: 'exp_swati', to: 'res_nin', label: 'partners', proof: 'Dr. Swati Bhardwaj provides nutritional guidance at Resolve to Save Lives, linking her expertise to NIN partnerships.' },
    { from: 'exp_ravi', to: 'res_nin', label: 'partners', proof: 'Ravi Kumar AV utilizes his networks at Resolve to Save Lives within robust collaborative ecosystems partnered securely with NIN.' },
    
    // Expert Past & Current Organizational Linkages
    { from: 'exp_ayushi', to: 'gov_niti', label: 'past_experience', proof: 'Has critical past operational experience actively brokering deployments within NITI Aayog.' },
    { from: 'exp_manjot', to: 'com_deloitte', label: 'past_role', proof: 'Operated within Deloitte executing massive health system strengthening and market assessments.' },
    { from: 'exp_deepmala', to: 'com_kpmg', label: 'consulting_role', proof: 'Currently bridges public health theory with KPMG enterprise consulting pipelines.' },
    { from: 'exp_jyoti', to: 'com_pwc', label: 'consulting_role', proof: 'Structures massive healthcare management operations as part of PwC India.' },
    { from: 'exp_saranya', to: 'com_pwc', label: 'consulting_role', proof: 'Drives strategic healthcare advisory pipelines inside PwC.' },
    { from: 'exp_yogita', to: 'com_pwc', label: 'consulting_role', proof: 'Consults heavily on digital health implementation within PwC architectures.' },
    { from: 'exp_ipbhagwat', to: 'gov_poshan', label: 'associated_with', proof: 'Actively associated with the POSHAN Alliance to execute structural nutritional mandates.' },
    { from: 'exp_neha', to: 'tech_dure', label: 'project_coordination', proof: 'Coordinates major digital health AI platforms directly at Dure Technologies.' },
    { from: 'exp_khyati', to: 'gov_gujarat', label: 'state_consultant', proof: 'Operates explicitly as the embedded State Consultant for the Govt of Gujarat Health Dept.' },
    { from: 'exp_kunal', to: 'res_phfi', label: 'consulting_role', proof: 'Advises directly on structural nutrition frameworks within the Public Health Foundation of India.' },
    { from: 'exp_meeta', to: 'glo_wfp', label: 'consultant', proof: 'Executes structural supply chain analysis bridging to the World Food Programme.' },
    { from: 'exp_meeta', to: 'gov_niti', label: 'director', proof: 'Served explicitly as a Director for the NITI Aayog Chair overseeing complex nutritional paradigms.' },
    { from: 'exp_meeta', to: 'gov_icmr', label: 'supported_by', proof: 'Authored Community-based Management of Acute Malnutrition deployments structurally supported by ICMR.' },
    { from: 'exp_meeta', to: 'fun_bmgf', label: 'funded_by', proof: 'Executed critical nutrition interventions formally funded by the Gates Foundation.' },
    { from: 'exp_meeta', to: 'gov_mohfw', label: 'coordinates_with', proof: 'Aligns massive CMAM frameworks structurally alongside MoHFW policies.' },
    { from: 'exp_srinidhi', to: 'tech_khushibaby', label: 'analytics_officer', proof: 'Tracks systemic health analytics operations straight inside Khushi Baby pipelines.' },
    { from: 'exp_rigveda', to: 'glo_find', label: 'director', proof: 'Serves as Director of Digital Health at FIND, driving global diagnostic accessibility paradigms.' },
    { from: 'exp_rigveda', to: 'glo_who', label: 'past_advisory', proof: 'Served as a critical member of the WHO Scientific Advisory Group of Experts on Essential Diagnostics.' },
    { from: 'exp_rigveda', to: 'gov_icmr', label: 'technical_support', proof: 'Provided deep structural technical support for ICMR’s antimicrobial resistance surveillance (i-AMRIT).' }
];

const levelMap = {
    'funder': 0, 'global': 0,
    'governance': 1, 'regulatory': 1,
    'tech_partner': 2, 'commercializer': 2,
    'research_academic': 3, 'expert': 4
};

nodesArray.forEach(n => {
    n.level = levelMap[n.group] !== undefined ? levelMap[n.group] : 4;
});
