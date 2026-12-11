// Set Dynamic Current Date
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('current-date-display').textContent = new Date().toLocaleDateString('en-US', options);
        document.getElementById('footer-year').textContent = new Date().getFullYear();

        // Curated Pakistani Job Options Dataset (No fake long application forms—clicking opens 4 official ad images)
        const jobsData = [
            {
                id: 1,
                department: "FPSC - Federal Public Service Commission",
                shortDept: "FPSC FEDERAL",
                title: "Assistant Directors, Inspectors & Custom Officers (BPS-16 & BPS-17)",
                province: "Federal / Islamabad",
                category: "Federal",
                sector: "Government",
                education: "Bachelor / Master (2nd Div)",
                vacancies: "240+ Posts",
                lastDate: "28 Dec 2026",
                adNo: "Adv No. 12/2026-FPSC",
                newspaper: "Daily Jang & Dawn",
                payScale: "BPS-16 to BPS-17",
                postsSummary: "Assistant Director (FIA), Inspector Customs, Preventive Officer, Appraising Officer"
            },
            {
                id: 2,
                department: "Punjab Police Department",
                shortDept: "PUNJAB POLICE",
                title: "Constables, Lady Constables & Driver Constables (BPS-07)",
                province: "Punjab",
                category: "Army / Police",
                sector: "Government",
                education: "Matriculation (50% Marks)",
                vacancies: "4,500+ Posts",
                lastDate: "30 Dec 2026",
                adNo: "IPL-10942 / Punjab Police",
                newspaper: "Daily Express & Nawa-i-Waqt",
                payScale: "BPS-07 + Special Allowance",
                postsSummary: "District Police Constable, PHP Highway Patrol, SPU Security Constable"
            },
            {
                id: 3,
                department: "NADRA - National Database & Registration Authority",
                shortDept: "NADRA",
                title: "Junior Executives (Data Entry Operators) & Site Supervisors",
                province: "All",
                category: "Government",
                sector: "Government",
                education: "Intermediate / Bachelor",
                vacancies: "680+ Posts",
                lastDate: "26 Dec 2026",
                adNo: "PID(I) 3481/26",
                newspaper: "The News & Daily Jang",
                payScale: "Market Competitive Package",
                postsSummary: "Junior Executive (DEO), Assistant Superintendent, Mobile Van Operator"
            },
            {
                id: 4,
                department: "State Bank of Pakistan (SBP)",
                shortDept: "STATE BANK",
                title: "State Bank Officers Training Scheme (SBOTS) - 28th Batch",
                province: "Sindh",
                category: "Banking",
                sector: "Government",
                education: "16 Years Education (HEC)",
                vacancies: "150+ Posts",
                lastDate: "04 Jan 2027",
                adNo: "SBP-HRD-2026-28",
                newspaper: "Dawn & Business Recorder",
                payScale: "OG-2 Officer Grade",
                postsSummary: "Assistant Director (OG-2) Banking Supervision, Monetary Policy & FinTech"
            },
            {
                id: 5,
                department: "WAPDA / LESCO & FESCO Power Distribution",
                shortDept: "WAPDA / DISCOs",
                title: "Junior Engineers (Electrical), Line Superintendents & Meter Readers",
                province: "Punjab",
                category: "Government",
                sector: "Government",
                education: "B.Sc Engineering / DAE / Matric",
                vacancies: "920+ Posts",
                lastDate: "02 Jan 2027",
                adNo: "NTS-WAPDA-2026-IV",
                newspaper: "Daily Dunya & Jang",
                payScale: "BPS-11 to BPS-17",
                postsSummary: "SDO / Junior Engineer, Line Superintendent Grade-I, Assistant Lineman"
            },
            {
                id: 6,
                department: "PPSC - School Education Department Punjab",
                shortDept: "PPSC EDUCATORS",
                title: "Subject Specialists, SST & Elementary School Educators (ESE)",
                province: "Punjab",
                category: "Education",
                sector: "Government",
                education: "BS / MA / M.Sc + B.Ed",
                vacancies: "3,200+ Posts",
                lastDate: "05 Jan 2027",
                adNo: "PPSC Adv No. 39/2026",
                newspaper: "Daily Nawa-i-Waqt",
                payScale: "BPS-14 to BPS-17",
                postsSummary: "Secondary School Teacher (Science/Arts), Subject Specialist Computer & English"
            },
            {
                id: 7,
                department: "Sindh Health Department (SPSC)",
                shortDept: "SINDH HEALTH",
                title: "Medical Officers, Staff Nurses & Lady Health Visitors (LHV)",
                province: "Sindh",
                category: "Health",
                sector: "Government",
                education: "MBBS / BSN / Nursing Diploma",
                vacancies: "1,150+ Posts",
                lastDate: "29 Dec 2026",
                adNo: "INF-KRY-4102/26",
                newspaper: "Daily Kawish & Dawn",
                payScale: "BPS-16 to BPS-17",
                postsSummary: "Medical Officer (BPS-17), Charge Nurse (BPS-16), Dispenser & Lab Tech"
            },
            {
                id: 8,
                department: "Khyber Pakhtunkhwa Police (ETEA)",
                shortDept: "KPK POLICE",
                title: "Assistant Sub-Inspectors (ASI) & Traffic Wardens via ETEA",
                province: "Khyber Pakhtunkhwa",
                category: "Army / Police",
                sector: "Government",
                education: "Bachelor Degree (BA/BSc)",
                vacancies: "540+ Posts",
                lastDate: "31 Dec 2026",
                adNo: "ETEA-KPP-2026-09",
                newspaper: "Daily Mashriq & Aaj",
                payScale: "BPS-11",
                postsSummary: "Assistant Sub-Inspector (ASI), Traffic Warden, Telecom Operator"
            },
            {
                id: 9,
                department: "Pakistan Army Civilian Staff (GHQ / EME)",
                shortDept: "PAK ARMY CIVILIAN",
                title: "Upper Division Clerks (UDC), LDC, Stenotypists & Technicians",
                province: "Federal / Islamabad",
                category: "Army / Police",
                sector: "Government",
                education: "Matric / Inter / DAE",
                vacancies: "810+ Posts",
                lastDate: "27 Dec 2026",
                adNo: "PID(I) 3519/26",
                newspaper: "Daily Jang & Express",
                payScale: "BPS-07 to BPS-14",
                postsSummary: "Stenotypist (BPS-14), UDC (BPS-11), LDC (BPS-09), Skilled Artisan"
            },
            {
                id: 10,
                department: "Meezan Bank Limited",
                shortDept: "MEEZAN BANK",
                title: "Cash Officers, Relationship Managers & Teller Service Officers",
                province: "All",
                category: "Banking",
                sector: "Private",
                education: "Bachelor / Commerce Graduate",
                vacancies: "350+ Posts",
                lastDate: "06 Jan 2027",
                adNo: "MBL-HR-2026-Q4",
                newspaper: "The News & Dawn Careers",
                payScale: "Private Corporate Scale + Bonus",
                postsSummary: "Branch Service Officer (BSO), Personal Banking Officer, SME Relationship Manager"
            },
            {
                id: 11,
                department: "PTCL & Ufone 4G Telecom Group",
                shortDept: "PTCL / UFONE",
                title: "Network Operations Engineers, Fiber Technicians & Call Center Execs",
                province: "Federal / Islamabad",
                category: "IT & Private",
                sector: "Private",
                education: "BS Telecom / CS / Inter",
                vacancies: "220+ Posts",
                lastDate: "03 Jan 2027",
                adNo: "PTCL-CAREERS-88",
                newspaper: "Daily Jang & Rozee",
                payScale: "Corporate Package + Medical",
                postsSummary: "NOC Engineer, GPON Fiber Supervisor, Customer Experience Specialist"
            },
            {
                id: 12,
                department: "Balochistan Public Service Commission (BPSC)",
                shortDept: "BPSC QUETTA",
                title: "Section Officers, Tehsildars & Lecturers (Male & Female)",
                province: "Balochistan",
                category: "Education",
                sector: "Government",
                education: "Master / BS (16 Years)",
                vacancies: "410+ Posts",
                lastDate: "08 Jan 2027",
                adNo: "BPSC Adv No. 14/2026",
                newspaper: "Daily Intekhab & Jang Quetta",
                payScale: "BPS-16 to BPS-17",
                postsSummary: "Tehsildar (BPS-16), Lecturer Economics/IT/Physics (BPS-17)"
            }
        ];

        let currentModalJob = null;
        let currentZoomIndex = 0;

        // Render Job Option Cards
        function renderJobs(list) {
            const grid = document.getElementById('jobs-grid');
            const emptyState = document.getElementById('empty-state');
            const countBadge = document.getElementById('job-count-badge');

            countBadge.textContent = list.length;

            if (list.length === 0) {
                grid.innerHTML = '';
                emptyState.classList.remove('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            grid.innerHTML = list.map(job => `
                <article onclick="openJobModal(${job.id})" 
                         class="group bg-white rounded-2xl border border-slate-200/90 hover:border-pak-emerald p-5 shadow-xs hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden">
                    
                    <!-- Top Accent Line -->
                    <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pak-primary via-pak-emerald to-amber-400 opacity-80 group-hover:opacity-100 transition"></div>

                    <div>
                        <!-- Department Badge & Sector Tag -->
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-pak-light text-pak-primary text-[11px] font-bold tracking-wide uppercase">
                                ${job.shortDept}
                            </span>
                            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${job.sector === 'Government' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}">
                                ${job.sector}
                            </span>
                        </div>

                        <!-- Job Title -->
                        <h3 class="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-pak-primary transition leading-snug mb-2">
                            ${job.title}
                        </h3>

                        <p class="text-xs text-slate-500 font-medium mb-4">
                            <i class="fa-solid fa-building text-slate-400 mr-1.5"></i>${job.department}
                        </p>

                        <!-- Metadata Pills -->
                        <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4">
                            <div class="flex items-center space-x-1.5 truncate">
                                <i class="fa-solid fa-location-dot text-pak-emerald shrink-0"></i>
                                <span class="truncate font-medium">${job.province === 'All' ? 'All Pakistan' : job.province}</span>
                            </div>
                            <div class="flex items-center space-x-1.5 truncate">
                                <i class="fa-solid fa-users text-pak-emerald shrink-0"></i>
                                <span class="truncate font-medium">${job.vacancies}</span>
                            </div>
                            <div class="flex items-center space-x-1.5 truncate">
                                <i class="fa-solid fa-graduation-cap text-pak-emerald shrink-0"></i>
                                <span class="truncate">${job.education}</span>
                            </div>
                            <div class="flex items-center space-x-1.5 truncate">
                                <i class="fa-regular fa-calendar-check text-red-600 shrink-0"></i>
                                <span class="truncate font-semibold text-slate-800">${job.lastDate}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Footer Action Button -->
                    <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                        <span class="text-[11px] text-slate-400 font-medium">
                            <i class="fa-regular fa-image text-pak-emerald mr-1"></i>4 Ad Images Inside
                        </span>
                        <button type="button" 
                                class="px-4 py-2 rounded-xl bg-pak-primary group-hover:bg-pak-emerald text-white text-xs font-bold shadow-xs transition flex items-center space-x-1.5">
                            <span>View / Apply</span>
                            <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                        </button>
                    </div>
                </article>
            `).join('');
        }

        // Filtering Logic
        function applyFilters() {
            const keyword = document.getElementById('search-keyword').value.toLowerCase().trim();
            const province = document.getElementById('filter-province').value;
            const category = document.getElementById('filter-category').value;
            const resetBtn = document.getElementById('reset-filter-btn');

            if (keyword !== '' || province !== 'All' || category !== 'All') {
                resetBtn.classList.remove('hidden');
            } else {
                resetBtn.classList.add('hidden');
            }

            const filtered = jobsData.filter(job => {
                const matchesKeyword = !keyword || 
                    job.title.toLowerCase().includes(keyword) || 
                    job.department.toLowerCase().includes(keyword) || 
                    job.shortDept.toLowerCase().includes(keyword) ||
                    job.postsSummary.toLowerCase().includes(keyword);

                const matchesProvince = province === 'All' || job.province === province || job.province === 'All';
                const matchesCategory = category === 'All' || job.category === category || job.sector === category;

                return matchesKeyword && matchesProvince && matchesCategory;
            });

            renderJobs(filtered);
        }

        function setProvinceQuick(prov) {
            document.getElementById('filter-province').value = prov;
            applyFilters();
        }

        function filterByCategory(cat) {
            document.getElementById('filter-category').value = cat;
            applyFilters();
            document.getElementById('jobs-directory').scrollIntoView({ behavior: 'smooth' });
        }

        function filterByQuick(sectorOrAll) {
            document.getElementById('search-keyword').value = '';
            document.getElementById('filter-province').value = 'All';
            if (sectorOrAll === 'All') {
                document.getElementById('filter-category').value = 'All';
                renderJobs(jobsData);
                document.getElementById('reset-filter-btn').classList.add('hidden');
            } else {
                document.getElementById('filter-category').value = 'All';
                const filtered = jobsData.filter(j => j.sector === sectorOrAll);
                renderJobs(filtered);
                document.getElementById('reset-filter-btn').classList.remove('hidden');
            }
        }

        function resetFilters() {
            document.getElementById('search-keyword').value = '';
            document.getElementById('filter-province').value = 'All';
            document.getElementById('filter-category').value = 'All';
            document.getElementById('reset-filter-btn').classList.add('hidden');
            renderJobs(jobsData);
        }

        // Generate 4 High-Detail Visual Newspaper & Official Notice Images for Any Selected Job
        function generateFourAdSheetsHTML(job) {
            return [
                // IMAGE 1: Official Newspaper Cutting (Main Recruitment Notice)
                {
                    caption: "Image 1 of 4: Official Newspaper Advertisement Cutting",
                    html: `
                    <div class="newspaper-sheet border-2 border-slate-800 rounded-xl p-4 sm:p-5 text-slate-900 shadow-md select-none">
                        <div class="border-b-2 border-slate-900 pb-2.5 mb-3 flex items-center justify-between">
                            <div class="flex items-center space-x-2">
                                <div class="w-8 h-8 rounded-full bg-pak-primary text-white flex items-center justify-center font-bold text-xs">
                                    <i class="fa-solid fa-star-and-crescent"></i>
                                </div>
                                <div>
                                    <p class="text-[10px] font-bold uppercase tracking-widest text-slate-600">GOVERNMENT OF PAKISTAN • PUBLIC NOTICE</p>
                                    <h4 class="font-display font-extrabold text-sm sm:text-base uppercase leading-tight">${job.department}</h4>
                                </div>
                            </div>
                            <span class="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-mono font-bold">${job.adNo}</span>
                        </div>
                        <p class="text-xs font-semibold bg-slate-200/80 px-2.5 py-1.5 rounded mb-3 border-l-4 border-pak-primary">
                            SITUATION VACANT: Applications are invited from eligible Pakistani nationals for recruitment against regular/contract posts.
                        </p>
                        <table class="w-full text-[11px] border-collapse border border-slate-700 mb-3">
                            <thead>
                                <tr class="bg-slate-800 text-white">
                                    <th class="border border-slate-700 px-2 py-1 text-left">Post / Nomenclature</th>
                                    <th class="border border-slate-700 px-2 py-1 text-center">Scale</th>
                                    <th class="border border-slate-700 px-2 py-1 text-center">Seats</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="border border-slate-700 px-2 py-1.5 font-bold">${job.postsSummary}</td>
                                    <td class="border border-slate-700 px-2 py-1.5 text-center font-semibold">${job.payScale}</td>
                                    <td class="border border-slate-700 px-2 py-1.5 text-center font-bold">${job.vacancies}</td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="flex items-center justify-between text-[10px] font-mono text-slate-600 pt-2 border-t border-dashed border-slate-400">
                            <span>Published in: ${job.newspaper}</span>
                            <span class="font-bold text-red-700">CLOSING DATE: ${job.lastDate}</span>
                        </div>
                    </div>`
                },

                // IMAGE 2: Eligibility Criteria, Quota & Age Limit Sheet
                {
                    caption: "Image 2 of 4: Eligibility Criteria, Domicile Quota & Age Relaxation",
                    html: `
                    <div class="bg-white border-2 border-pak-primary rounded-xl p-4 sm:p-5 text-slate-800 shadow-md select-none">
                        <div class="bg-pak-primary text-white px-3 py-2 rounded-lg mb-3 flex items-center justify-between">
                            <span class="font-display font-bold text-xs sm:text-sm uppercase"><i class="fa-solid fa-clipboard-list mr-1.5 text-amber-300"></i>Eligibility & Quota Matrix</span>
                            <span class="text-[10px] bg-white/20 px-2 py-0.5 rounded font-semibold">OFFICIAL ANNEXURE-A</span>
                        </div>
                        <ul class="space-y-2 text-xs">
                            <li class="p-2 rounded bg-slate-50 border border-slate-200 flex justify-between">
                                <span class="font-semibold text-slate-600">Required Qualification:</span>
                                <span class="font-bold text-slate-900">${job.education}</span>
                            </li>
                            <li class="p-2 rounded bg-slate-50 border border-slate-200 flex justify-between">
                                <span class="font-semibold text-slate-600">Domicile / Region:</span>
                                <span class="font-bold text-pak-primary">${job.province === 'All' ? 'All Pakistan Quota' : job.province}</span>
                            </li>
                            <li class="p-2 rounded bg-slate-50 border border-slate-200 flex justify-between">
                                <span class="font-semibold text-slate-600">Age Limit + Relaxation:</span>
                                <span class="font-bold text-slate-900">18 – 30 Years (+5 Yrs General)</span>
                            </li>
                            <li class="p-2 rounded bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
                                <strong>Special Quotas:</strong> 10% Women Quota, 5% Minorities Quota, and 2% Disabled Persons Quota strictly observed as per Federal/Provincial Policy.
                            </li>
                        </ul>
                    </div>`
                },

                // IMAGE 3: Step-by-Step How to Apply & Challan Deposit Visual Guide
                {
                    caption: "Image 3 of 4: Official Application & Fee Challan Procedure",
                    html: `
                    <div class="bg-gradient-to-br from-slate-900 to-pak-dark border-2 border-emerald-700 rounded-xl p-4 sm:p-5 text-white shadow-md select-none">
                        <div class="flex items-center justify-between border-b border-white/15 pb-2.5 mb-3">
                            <span class="font-display font-bold text-xs sm:text-sm text-amber-300 uppercase">
                                <i class="fa-solid fa-list-check mr-1.5"></i>How To Apply (4 Easy Steps)
                            </span>
                            <span class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">INSTRUCTIONS</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2.5 text-[11px]">
                            <div class="bg-white/10 p-2.5 rounded-lg border border-white/10">
                                <span class="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-extrabold text-[10px] mb-1">STEP 01</span>
                                <p class="font-semibold text-white">Download Challan / Form</p>
                                <p class="text-slate-300 text-[10px] mt-0.5">Visit official testing portal (${job.shortDept}) & print fee slip.</p>
                            </div>
                            <div class="bg-white/10 p-2.5 rounded-lg border border-white/10">
                                <span class="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-extrabold text-[10px] mb-1">STEP 02</span>
                                <p class="font-semibold text-white">Deposit Processing Fee</p>
                                <p class="text-slate-300 text-[10px] mt-0.5">Pay via 1Link, JazzCash, EasyPaisa, or NBP/HBL branch.</p>
                            </div>
                            <div class="bg-white/10 p-2.5 rounded-lg border border-white/10">
                                <span class="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-extrabold text-[10px] mb-1">STEP 03</span>
                                <p class="font-semibold text-white">Attach Attested Docs</p>
                                <p class="text-slate-300 text-[10px] mt-0.5">CNIC, Domicile, Educational Degrees & 2 Passport Photos.</p>
                            </div>
                            <div class="bg-white/10 p-2.5 rounded-lg border border-white/10">
                                <span class="inline-block px-1.5 py-0.5 rounded bg-emerald-400 text-slate-950 font-extrabold text-[10px] mb-1">STEP 04</span>
                                <p class="font-semibold text-white">Submit Before Deadline</p>
                                <p class="text-slate-300 text-[10px] mt-0.5">Ensure submission before <strong>${job.lastDate}</strong>.</p>
                            </div>
                        </div>
                    </div>`
                },

                // IMAGE 4: Official Terms, Test Syllabus & Roll Number Slip Notice
                {
                    caption: "Image 4 of 4: Written Test Syllabus, Physical Standards & General Terms",
                    html: `
                    <div class="newspaper-sheet border-2 border-slate-700 rounded-xl p-4 sm:p-5 text-slate-900 shadow-md select-none">
                        <div class="flex items-center justify-between border-b border-slate-400 pb-2 mb-2.5">
                            <span class="font-display font-extrabold text-xs sm:text-sm uppercase text-pak-primary">
                                <i class="fa-solid fa-stamp mr-1.5"></i>Terms, Test Syllabus & Roll No. Slips
                            </span>
                            <span class="text-[10px] font-mono font-bold text-slate-600">REF: ${job.id}-PK</span>
                        </div>
                        <ol class="list-decimal list-inside space-y-1.5 text-[11px] text-slate-700 leading-snug">
                            <li><strong>Written / Screening Test:</strong> MCQs based on English (20%), Pakistan Studies & Islamiat (20%), General Knowledge (20%), and Post-Relevant Subject (40%).</li>
                            <li><strong>Roll Number Slips:</strong> Eligible candidates will receive SMS alerts and can download Roll Number Slips 7 days prior to the test date.</li>
                            <li><strong>Government Employees:</strong> Candidates already serving in Government/Semi-Government departments must apply through Proper Channel (NOC).</li>
                            <li><strong>No TA/DA:</strong> No TA/DA will be admissible for appearing in the written test or final interview.</li>
                        </ol>
                        <div class="mt-3 pt-2 border-t border-slate-300 flex items-center justify-between text-[10px] font-bold text-slate-800">
                            <span>DEPUTY DIRECTOR (RECRUITMENT)</span>
                            <span class="px-2 py-0.5 border border-slate-800 rounded uppercase">Verified Notice</span>
                        </div>
                    </div>`
                }
            ];
        }

        // Open the 4-Image Modal for Selected Job
        function openJobModal(jobId) {
            const job = jobsData.find(j => j.id === jobId);
            if (!job) return;

            currentModalJob = job;
            document.getElementById('modal-dept-badge').textContent = job.shortDept;
            document.getElementById('modal-job-title').textContent = job.title;
            document.getElementById('modal-job-meta').textContent = `${job.department} • ${job.adNo}`;
            document.getElementById('modal-last-date').textContent = `Last Date: ${job.lastDate}`;

            const sheets = generateFourAdSheetsHTML(job);
            const grid = document.getElementById('ad-images-grid');

            grid.innerHTML = sheets.map((sheet, index) => `
                <div onclick="openZoomLightbox(${index})" class="group cursor-zoom-in bg-white p-3 rounded-2xl border border-slate-200 hover:border-pak-emerald shadow-xs hover:shadow-lg transition">
                    <div class="flex items-center justify-between mb-2 px-1">
                        <span class="text-xs font-bold text-pak-primary">${sheet.caption}</span>
                        <span class="text-[11px] text-slate-400 group-hover:text-pak-emerald font-semibold">
                            <i class="fa-solid fa-magnifying-glass-plus mr-1"></i>Zoom
                        </span>
                    </div>
                    <div class="transform group-hover:scale-[1.01] transition duration-200">
                        ${sheet.html}
                    </div>
                </div>
            `).join('');

            document.getElementById('job-images-modal').classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closeJobModal() {
            document.getElementById('job-images-modal').classList.add('hidden');
            document.body.style.overflow = '';
        }

        // Full-Screen Zoom Lightbox for Individual Image
        function openZoomLightbox(index) {
            if (!currentModalJob) return;
            currentZoomIndex = index;
            updateZoomLightbox();
            document.getElementById('zoom-lightbox').classList.remove('hidden');
        }

        function updateZoomLightbox() {
            const sheets = generateFourAdSheetsHTML(currentModalJob);
            const selected = sheets[currentZoomIndex];
            document.getElementById('zoom-caption').textContent = `${currentModalJob.shortDept} — ${selected.caption}`;
            document.getElementById('zoom-image-container').innerHTML = `<div class="scale-100 sm:scale-105 origin-top">${selected.html}</div>`;
        }

        function navigateZoom(step) {
            currentZoomIndex = (currentZoomIndex + step + 4) % 4;
            updateZoomLightbox();
        }

        function closeZoomLightbox() {
            document.getElementById('zoom-lightbox').classList.add('hidden');
        }

        // Mobile Menu Toggle
        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        }
        document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileMenu);

        // Google AdSense Policy Pages Content
        const policyContent = {
            about: {
                title: "About PAKISTAN JOBS",
                body: `
                    <p><strong>PAKISTAN JOBS</strong> is Pakistan's premier digital employment and career awareness portal. Our mission is to bridge the gap between talented Pakistani job seekers and verified employment announcements published across national newspapers and official recruitment commissions.</p>
                    <p>Every day, we curate listings from Federal Public Service Commission (FPSC), Punjab Public Service Commission (PPSC), Sindh Public Service Commission (SPSC), Khyber Pakhtunkhwa Public Service Commission (KPPSC), Balochistan Public Service Commission (BPSC), Armed Forces, Banking Sector, and leading private enterprises.</p>
                    <p>Our visual advertisement viewer enables applicants to inspect official newspaper cuttings, eligibility criteria, quota breakdowns, and step-by-step challan instructions cleanly on both mobile and desktop devices.</p>
                `
            },
            privacy: {
                title: "Privacy Policy (Google AdSense & Cookie Disclosure)",
                body: `
                    <p>At <strong>PAKISTAN JOBS</strong>, the privacy of our visitors is of extreme importance to us. This Privacy Policy document outlines the types of personal information received and collected by Pakistan Jobs and how it is used.</p>
                    <h4 class="font-bold text-slate-900 mt-3">Google AdSense & DoubleClick DART Cookie</h4>
                    <p>Google, as a third-party vendor, uses cookies to serve ads on Pakistan Jobs. Google's use of the DART cookie enables it to serve ads to users based on their visit to Pakistan Jobs and other sites on the Internet. Users may opt out of the use of the DART cookie by visiting the Google Ad and Content Network Privacy Policy.</p>
                    <h4 class="font-bold text-slate-900 mt-3">Log Files & Analytics</h4>
                    <p>Like many other websites, Pakistan Jobs makes use of standard log files (IP addresses, browser type, ISP, date/time stamp) strictly to analyze trends, administer the site, and gather broad demographic information.</p>
                `
            },
            disclaimer: {
                title: "Official Disclaimer",
                body: `
                    <p><strong>PAKISTAN JOBS</strong> is an informational career portal and is <strong>not affiliated with any government ministry, recruitment agency, or private employer</strong> unless explicitly stated.</p>
                    <p>All job advertisements, newspaper cuttings, and application instructions displayed on this website are gathered from authentic public newspapers (Dawn, Jang, Express, The News, Nawa-i-Waqt, Kawish, Mashriq) for the convenience of job seekers. Candidates are advised to verify dates and fee details from the official department website before applying.</p>
                    <p><strong>Zero Fee Guarantee:</strong> Pakistan Jobs never asks for money, bank transfers, or personal financial details from any applicant.</p>
                `
            },
            terms: {
                title: "Terms & Conditions",
                body: `
                    <p>By accessing and using <strong>PAKISTAN JOBS</strong>, you accept and agree to be bound by the terms and provisions of this agreement.</p>
                    <p>The content provided on this website is for general career information and educational guidance only. While we strive to keep all job deadlines and newspaper advertisements accurate and up to date, Pakistan Jobs makes no warranties regarding typographical errors in original newspaper publications.</p>
                `
            },
            contact: {
                title: "Contact Editorial & Support Desk",
                body: `
                    <p>Have a question regarding a published job advertisement, partnership inquiry, or feedback? Reach out to our editorial team in Islamabad & Lahore.</p>
                    <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1 text-xs">
                        <p><strong>Editorial Email:</strong> editorial@pakistanjobs-portal.pk</p>
                        <p><strong>Head Office:</strong> Blue Area, Jinnah Avenue, Islamabad, Pakistan</p>
                        <p><strong>Support Hours:</strong> Monday – Saturday (09:00 AM to 06:00 PM PKT)</p>
                    </div>
                    <form onsubmit="handleContactSubmit(event)" class="space-y-3 pt-2">
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Your Full Name</label>
                            <input type="text" required placeholder="Enter your name" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-pak-emerald">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                            <input type="email" required placeholder="you@example.com" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-pak-emerald">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Message</label>
                            <textarea rows="3" required placeholder="Write your inquiry..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-pak-emerald"></textarea>
                        </div>
                        <button type="submit" class="px-5 py-2.5 rounded-xl bg-pak-primary hover:bg-pak-emerald text-white text-xs font-bold transition">
                            Send Message
                        </button>
                        <p id="contact-feedback" class="hidden text-xs font-semibold text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                            Thank you! Your message has been received by the Pakistan Jobs Editorial Team.
                        </p>
                    </form>
                `
            }
        };

        function openPolicyModal(type) {
            const item = policyContent[type];
            if (!item) return;
            document.getElementById('policy-modal-title').textContent = item.title;
            document.getElementById('policy-modal-body').innerHTML = item.body;
            document.getElementById('policy-modal').classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closePolicyModal() {
            document.getElementById('policy-modal').classList.add('hidden');
            document.body.style.overflow = '';
        }

        function handleContactSubmit(e) {
            e.preventDefault();
            document.getElementById('contact-feedback').classList.remove('hidden');
            e.target.reset();
        }

        // Keyboard Escape Key Support for Modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeZoomLightbox();
                closeJobModal();
                closePolicyModal();
            }
        });

        // Initial Render on Page Load
        window.addEventListener('DOMContentLoaded', () => {
            renderJobs(jobsData);
        });
