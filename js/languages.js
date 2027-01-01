// Language translations for AstroIndexer website
const translations = {
    en: {
        // Navigation
        nav: {
            whatis: "Overview",
            features: "Features",
            mobile: "Mobile App",
            whatsnew: "What's New",
            pricing: "Pricing",
            documentation: "Documentation",
            faq: "FAQ",
            changelog: "Changelog",
            support: "Support",
            download: "Download"
        },

        // Hero Section
        hero: {
            title: "AstroIndexer",
            subtitle: "Understand Your Astrophotography",
            description: "AstroIndexer analyzes your imaging history to reveal equipment performance, seeing patterns, and what actually improves your results.",
            platforms: "Runs locally on your computer",
            cta: {
                download: "Download 1.0",
                learnMore: "Learn More"
            },
            scroll: "Scroll to continue",
            priceTeaser: "Free trial · 14 days · 10 objects · Professional €89 one-time"
        },

        // Features Section
        features: {
            title: "Powerful Features for Astrophotographers",
            subtitle: "Everything you need to organize, analyze, and understand your astronomical imaging data",
            badge: {
                standard: "Core",
                pro: "Pro",
                new: "New"
            },
            items: {
                organization: {
                    title: "Smart Organization",
                    description: "7-stage scanning pipeline extracts 93+ fields from FITS and XISF headers. Supports SeeStar smart telescopes, NINA CSV integration, and stacked-image detection."
                },
                gallery: {
                    title: "Gallery & File Browser",
                    description: "Browse large collections and filter frames by quality, equipment or moon phase."
                },
                equipment: {
                    title: "Equipment Manager",
                    description: "Auto-discovery from FITS headers with automatic filter recognition, gain/offset detection, QE sensor curves, calibration library, and Bortle sky brightness settings."
                },
                statistics: {
                    title: "Statistics & Reporting",
                    description: "Session statistics, exposure totals by target and filter, equipment performance baselines, and quality distribution analysis."
                },
                planning: {
                    title: "Session Planner",
                    description: "Equipment-aware target recommendations based on your optics, location, season, and sky conditions. 5-state project pipeline with Smart Plan scoring and moon analysis."
                },
                catalogue: {
                    title: "Catalogue Completion",
                    description: "Track progress across 26+ astronomical catalogues including Messier, NGC, IC, Caldwell, and Sharpless with color-coded visual grids."
                },
                autopilot: {
                    title: "Autopilot Pipeline",
                    description: "One-click automated workflow: scan folders, detect equipment, create calibration sets, run quality analysis, and Imaging Intelligence in a single pipeline."
                },
                integration: {
                    title: "PixInsight & AstroBin",
                    description: "AstroBin gallery sync with published badges and acquisition push. PixInsight AutoIntegrate export with combination mode selection."
                },
                celestial: {
                    title: "Sky Atlas & Celestial Map",
                    description: "Interactive sky atlas with FOV overlays and mosaic positioning, plus a celestial map showing your imaging coverage across the sky."
                },
                quality: {
                    title: "Quality Analysis",
                    description: "Automatically score your captures and find the best frames for clean, detail-rich stacks. AstroIndexer detects sharpness, signal, star shape, background problems, and common capture errors."
                },
                ml: {
                    title: "Imaging Intelligence",
                    description: "Spot the patterns in your astrophotography: which nights, filters, setups, and conditions truly deliver the best results - and where hidden problems are holding your image quality back."
                },
                aiinsights: {
                    title: "Local AI Insights",
                    description: "Get clear, easy-to-follow recommendations for frame selection, stacking, and equipment optimization - running locally on your computer by default, with optional support from OpenAI or Claude."
                },
                platesolver: {
                    title: "Built-In Plate Solver",
                    description: "AstroIndexer's own plate solver detects the star field, computes the WCS solution, and stores native SIP distortion coefficients per frame — no external ASTAP or astrometry.net to install. 18.6% faster median solve time than ASTAP."
                },
                stacking: {
                    title: "Stacking & Processing",
                    description: "Choose frames using quality scores and filter coverage. Stack and process in AstroIndexer or hand the selection to PixInsight AutoIntegrate."
                },
                detector: {
                    title: "Object Detector",
                    description: "Annotates every catalogued object in a solved frame — galaxies, clusters and more — cross-matched against LEDA, SDSS, MCG and 2MASX, with a keep / reject findings table."
                },
                loupe: {
                    title: "Inspect Loupe",
                    description: "Inspect stars at 1:1 in the gallery. Check star size and shape, read RGB values and view the histogram as you move across a frame."
                },
                backfocus: {
                    title: "Backfocus Manager",
                    description: "Build your imaging train from a vendor inventory, see it drawn to scale, and get the exact spacer combination to hit each sensor's required backfocus — with an under / within / over tolerance band."
                },
                mobile: {
                    title: "Mobile Companion Apps",
                    description: "Browse your catalogue, check per-object capture stats, and see Scan, QA and ML status from the field or the couch. Available for iOS and Android."
                }
            }
        },

        press: {
            title: "In the Press",
            summary: "In his preview of AstroIndexer 1.0, Trey Abbe explores how quality analysis and Imaging Intelligence help you choose which frames to stack across multiple nights.",
            link: "Read the ScopeTrader article",
            date: "December 11, 2026"
        },

        releases: {
            cta: "New in 1.0",
            highlights: "AstroIndexer 1.0 highlights",
            date: "December 31, 2026",
            subtitle: "What’s new in AstroIndexer, from the first betas to the stable release.",
            stable: "Stable release",
            intro: "AstroIndexer 1.0 is the first stable release for Windows, macOS and Linux.",
            gpu: "GPU acceleration (beta) is available for compatible NVIDIA and AMD graphics cards on Windows and Linux. It is off until you turn it on.",
            calibration: "Match calibration frames by sensor crop, share calibration sets across sessions and reuse master frames across FITS and XISF files.",
            gallery: "Choose what appears on Gallery cards and explore five redesigned report views.",
            help: "Watch video lessons from the Welcome screen or Help. The offline manual is now available in German and Spanish. You can switch languages without restarting.",
            improved: "Improved",
            scan: "Preview PSD and PSB files and cancel a scan while AstroIndexer is still looking for files.",
            update: "Before you update",
            library: "Version 1.0 opens libraries created with RC6 (27.8.0) or later. Older libraries cannot be upgraded.",
            scores: "To compare older and current quality scores, run quality analysis again on those frames together.",
            build: "Build",
            builds: "Builds",
            rc7Date: "December 12, 2026",
            rc7: "Autopilot shows the folder size and image count before you start. Choose Scan only to browse your archive first, or stack just the latest night. Customize the information on Gallery cards.",
            rc6Date: "November 28, 2026",
            rc6: "Preview a stacking recipe and combine H-alpha with RGB or LRGB data. The guided updater verifies downloads and helps you recover from an interrupted update. Update 3 adds a 14-step screenshot tour in English, German and Spanish.",
            rc5Date: "November 22, 2026",
            rc5: "A redesigned Gallery gives your images more room. Open the frames behind a Performance Insight and return to the same view. Stack selected exposures and process the result inside AstroIndexer.",
            rc4Date: "September 7, 2026",
            rc4: "Quality analysis and automatic tagging run faster. The Planner shows target altitude, Moon position and darkness alongside your schedule. Switch between keepers, rejected frames and frames that need review.",
            rc3Date: "August 23, 2026",
            rc3: "Import capture details from DWARF smart telescopes and review flagged frames by imaging night.",
            rc2Date: "July 24, 2026",
            rc1Date: "June 28, 2026",
            newsletter: "Read the RC1 newsletter"
        },

        rc1: {
            platesolver: {
                title: "A Plate Solver, Built In",
                description: "No more shelling out to an external tool. AstroIndexer's own plate solver detects the star field, computes the WCS solution, and stores native SIP distortion coefficients right alongside your frame. In the latest raw-light benchmark it posted an 18.6% lower median solve time than ASTAP.",
                points: [
                    "Native WCS with a full SIP distortion model, captured per frame",
                    "No external astrometry.net or ASTAP install to configure or maintain",
                    "18.6% lower median solve time than ASTAP in the latest raw-light benchmark",
                    "Solutions stored with your library, ready for framing and mosaics"
                ]
            },
            loupe: {
                title: "Pixel-Peep Any Frame with the Inspect Loupe",
                description: "Move the loupe across a frame to compare stars in the center and corners. Check the measurements and histogram without leaving the gallery.",
                points: [
                    "Live FWHM, HFR, eccentricity and SNR as you move across the frame",
                    "View PSFSNR and PSFSW estimates side by side",
                    "Per-pixel RGB readout and an RGB histogram with log and percentile toggles",
                    "Fit, 1:1 and WCS inspect modes for fast triage"
                ]
            },
            stacking: {
                title: "Stack and Process in AstroIndexer",
                description: "Use measured frame quality and filter coverage to choose what goes into your stack. Review the inputs, then stack and process in AstroIndexer or send the selected frames to PixInsight AutoIntegrate.",
                points: [
                    "QA-driven frame selection into Excellent / Good / Acceptable / Reject buckets, filter-balanced",
                    "Automatic PixInsight stacking via AutoIntegrate, with RC Astro tool detection (BlurX / StarX / NoiseX)",
                    "Built-in stacking and processing with the AstroIndexer Processing Suite",
                    "Ready-made sequences for OSC, broadband (LRGB / RGB) and narrowband (SHO / HOO)",
                    "Presets for every goal: Default Stack, Deep Stack, Sharp Focus"
                ]
            },
            detector: {
                title: "See Every Object in the Frame",
                description: "Point the Object Detector at any solved frame and it annotates every catalogued object it finds — galaxies, clusters and more — cross-matched against LEDA, SDSS, MCG and 2MASX, with a keep / reject findings table and per-object thumbnails.",
                points: [
                    "Catalog-assisted detection against LEDA, SDSS, MCG, 2MASX, NVSS and more",
                    "Every finding annotated on the frame and listed with class, catalogue and position",
                    "Uses your WCS solution for accurate identification",
                    "Keep or reject detections, then export the findings"
                ]
            },
            overlay: {
                title: "Export Share-Ready Images with Overlays",
                description: "Turn your processed results into images that are ready to post. Image Overlay Export lays acquisition details, object info, a minimap and your own branding straight onto each frame, then batch-exports your whole library at the size you choose.",
                points: [
                    "Acquisition, object, minimap and branding overlays",
                    "Batch export across your whole library at a chosen width",
                    "Signature preset for a consistent, branded look",
                    "Sorted by best score, ready to share"
                ]
            },
            backfocus: {
                title: "Dial In Your Imaging Train Before You Go Out",
                description: "The Backfocus Manager grew up. Build your train from a vendor inventory, see it drawn to scale, and get the exact spacer combination to hit each sensor's required backfocus — with an under / within / over band so you know instantly when you are in tolerance.",
                points: [
                    "To-scale image-train diagram from optic to sensor plane",
                    "Filter-glass compensation folded into the spacing math",
                    "Spacer solver that names the combination to reach target backfocus",
                    "Export a checklist to take to the scope"
                ]
            },
            mobile: {
                title: "Your Library, In Your Pocket",
                description: "AstroIndexer now has companion apps for iOS and Android. Browse your catalogue, check per-object capture stats, and see Scan, QA and ML status on any target — from the field or from the couch.",
                points: [
                    "Per-object capture summary: total exposure, frames, rig and date range",
                    "Scan / Rig / QA / ML / Image pipeline status at a glance",
                    "Object previews synced from your indexed library"
                ],
                ios: "iOS — live now on the App Store",
                android: "Android — available on Google Play"
            }
        },

        // Details Section (feature showcases)
        details: {
            title: "See AstroIndexer in Action",
            subtitle: "Powerful tools designed for serious astrophotographers",
            gallery: {
                title: "Gallery & File Browser",
                description: "Start with a catalogue and drill down to an individual frame. Filter the results to find exposures from a particular setup or night.",
                points: [
                    "Scroll through thumbnails in large libraries",
                    "Smart filters with hierarchical categories",
                    "AstroBin published badges on target cards",
                    "Quality, calibration, and filter badges at a glance"
                ]
            },
            index: {
                title: "Index & Overview",
                description: "Your command center for all imaging data. See collection statistics, equipment performance, recent sessions, and AstroBin sync status at a glance.",
                points: [
                    "Complete collection statistics with target counts",
                    "Equipment performance overview per setup",
                    "AstroBin published status for each target",
                    "Quick access to recent scanning sessions"
                ]
            },
            autopilot: {
                title: "One-Click Autopilot Setup",
                description: "Point AstroIndexer at your imaging folder and let Autopilot handle everything: scanning, equipment detection, tagging, calibration set creation, gain/offset setup, quality analysis, and Imaging Intelligence -- all in one automated pipeline.",
                points: [
                    "Scans and indexes all FITS/XISF files automatically",
                    "Auto-detects equipment, creates calibration sets, populates gain/offset",
                    "Optional Quality Analysis (FWHM, HFR, star detection) in the same run",
                    "Optional Imaging Intelligence (pattern discovery, stacking recommendations)",
                    "Optional PixInsight Auto-Stack via AutoIntegrate"
                ]
            },
            quality: {
                title: "Quality Analysis",
                description: "Compare exposures before stacking. Check star size, shape and signal, then review frames flagged for problems such as clouds or poor focus.",
                points: [
                    "Compare FWHM, HFR and eccentricity across frames",
                    "Review quality scores and warnings together",
                    "Analyze a batch of exposures in one run",
                    "Sensor heatmaps showing FWHM, SNR, and aberration across the field"
                ]
            },
            equipment: {
                title: "Equipment Manager",
                description: "Auto-discovers telescopes, cameras, and filters from your FITS headers. Automatic filter recognition, gain/offset detection, QE sensor curves, calibration library with target linking, and observing site configuration.",
                points: [
                    "Automatic filter recognition (broadband, narrowband, special) and gain/offset detection from FITS headers",
                    "QE curves for IMX183, IMX294, IMX455, IMX585, and 5 more sensors with auto-import",
                    "Calibration library: auto-created sets with temperature/gain matching, linked to imaging targets",
                    "Location settings with Bortle class (1-9), SQM calculation, and AstroBin equipment sync",
                    "SeeStar S50, S30, and S30 Pro smart telescope support"
                ]
            },
            planner: {
                title: "Session Planner",
                description: "Recommends suitable targets based on your equipment capabilities, observing location, time of year, and sky conditions. 5-state project pipeline (Queued, Planned, Scheduled, Active, Completed) with Smart Plan scoring.",
                points: [
                    "Equipment-aware suitability scoring: matches targets to your focal length, sensor, and FOV",
                    "Location and season-aware: altitude, visibility windows, and best-month calculations",
                    "Moon impact analysis with filter-specific safe-zone thresholds",
                    "QE-aware exposure recommendations per filter",
                    "NINA XML export and Telescopius CSV export"
                ]
            },
            catalogue: {
                title: "Catalogue Completion",
                description: "Track your progress through 26+ astronomical catalogues including Messier (110), NGC (7,840), IC (5,386), Caldwell, Sharpless, and more with color-coded visual grids.",
                points: [
                    "Green = processed, yellow = raw only, gray = not imaged",
                    "Cross-catalogue alias resolution (M42 = NGC 1976)",
                    "Context menu: preview, open in gallery, SIMBAD lookup",
                    "Completion percentage per catalogue"
                ]
            },
            celestial: {
                title: "Interactive Celestial Map",
                description: "Visualize your entire imaging collection on an interactive sky map. See coverage gaps, plan future sessions, and explore your astrophotography journey across the sky.",
                points: [
                    "Interactive 3D sky visualization",
                    "Coverage heatmap overlay",
                    "Object tracking and planning",
                    "Real-time position updates"
                ]
            },
            skyatlas: {
                title: "Sky Atlas",
                description: "Interactive sky atlas with field-of-view overlays showing exactly what your equipment captures. Plan mosaic panels, check framing, and discover new targets.",
                points: [
                    "FOV overlay matching your exact equipment",
                    "Mosaic panel positioning and planning",
                    "Plate solving integration",
                    "Target search with catalogue cross-reference"
                ]
            },
            astrobin: {
                title: "AstroBin Integration",
                description: "Sync your AstroBin gallery with automatic catalogue-ID matching. See which targets you have published, push acquisition data, and display published badges in your local gallery.",
                points: [
                    "One-click gallery sync with auto-matching",
                    "Published badges on gallery thumbnails",
                    "Push sub-frame counts and filter data to AstroBin",
                    "Offline browsing with cached data",
                    "Equipment Presets — sync telescope, camera, mount, filter, and accessory setups from your AstroBin profile"
                ]
            },
            stacking: {
                title: "Stacking Advisor",
                description: "Compare the quality and number of frames for each filter. Review the color palette suggested for your filters and target before exporting to AutoIntegrate.",
                points: [
                    "Intelligent palette selection: SHO, HOO, LRGB, Dynamic SHO, and more",
                    "Frame quality tiers: Excellent, Good, Poor with per-filter balance",
                    "StarXTerminator + RGB broadband star recombination workflow",
                    "One-click export to PixInsight AutoIntegrate JSON"
                ]
            }
        },

        // Imaging Intelligence Section
        ml: {
            title: "Imaging Intelligence",
            subtitle: "What makes your best imaging nights stand out?",
            dashboard: {
                title: "Imaging Intelligence Dashboard",
                description: "Compare sessions to see how moonlight, temperature and equipment affect your images. Review the measurements behind each finding before changing your setup.",
                points: [
                    "Find recurring patterns in your imaging history",
                    "Confidence-scored insights with specific actions",
                    "AI-powered summaries via GPT-4o or Claude"
                ]
            },
            heatmap: {
                title: "Sensor Performance Heatmap",
                description: "Spatial quality maps across your sensor reveal tilt, coma, astigmatism, and vignetting patterns that are invisible in single-metric views.",
                points: [
                    "FWHM, SNR, and star density maps across the field",
                    "Aberration detection: coma, astigmatism, field curvature",
                    "Dead pixel and vignetting analysis"
                ]
            },
            exposure: {
                title: "Exposure & SNR Analysis",
                description: "QE-aware exposure recommendations using your sensor's actual quantum efficiency at each filter wavelength. Data-driven, not rule-of-thumb.",
                points: [
                    "QE-aware signal-to-noise calculations",
                    "Per-filter exposure optimization",
                    "Integration time planning per target"
                ]
            },
            patterns: {
                title: "Environmental & Optical Patterns",
                description: "Discovers seeing bimodality, cloud cover impact, sky gradient trends, field curvature signatures, sensor tilt, and optical degradation over time.",
                points: [
                    "Bimodal seeing detection and thresholds",
                    "Moon impact analysis: broadband vs narrowband",
                    "Optical quality trending across sessions"
                ]
            },
            session: {
                title: "Session & Equipment Analysis",
                description: "Compare session-by-session quality, track equipment performance over time, and identify your peak imaging hours and best equipment configurations.",
                points: [
                    "Peak imaging hours identification",
                    "Equipment degradation trending",
                    "Weekday vs weekend quality analysis"
                ]
            },
            insights: {
                title: "AI-Generated Insights",
                description: "Get plain-language summaries of imaging patterns and suggested checks for your equipment and capture settings. Generate insights locally or use an optional provider. The example shows the underlying measurements for WR 134.",
                points: [
                    "Personalized improvement recommendations",
                    "Equipment-specific optimization tips",
                    "Filter and target strategy guidance"
                ]
            }
        },

        // Download Section
        download: {
            title: "Download AstroIndexer",
            subtitle: "Free to try, works on all major platforms",
            windows: {
                detail: "Installer (.exe) \u00b7 Windows 10+"
            },
            macos: {
                detail: "Apple silicon (.pkg) \u00b7 macOS 26+"
            },
            linux: {
                detail: "Archive (.tar.gz) \u00b7 Ubuntu 22.04+"
            },
            note: "To try AstroIndexer, request a free license for 14 days and up to 10 objects. We’ll email you the license file."
        },

        // Imaging Insights (merged proof block)
        insights: {
            title: "Your Data Tells a Story",
            subtitle: "Real metrics from a single astrophotographer's dataset \u2014 extracted automatically from FITS headers and quality analysis.",
            cards: {
                frames: {
                    value: "1,909",
                    label: "Frames Indexed",
                    detail: "Every frame contributes to a deeper performance profile."
                },
                sessions: {
                    value: "62",
                    label: "Imaging Nights",
                    detail: "Every session adds context to your long-term results."
                },
                seeing: {
                    value: '1.9"',
                    label: "Best Seeing",
                    detail: "Automatically tracked across your imaging history."
                },
                fwhm: {
                    value: '2.7"',
                    label: "Average FWHM",
                    detail: "Measured via Moffat PSF fitting across all analyzed frames."
                },
                setup: {
                    value: "APO 94mm + QHY268M",
                    label: "Most Productive Setup",
                    detail: "Ranked by quality-weighted imaging hours."
                },
                months: {
                    value: "May, Jun, Sep",
                    label: "Best Imaging Months",
                    detail: "Based on your historical quality scores."
                }
            },
            caption: "Your insights are generated from your own sessions. No manual data entry required."
        },

        problem: {
            lead: "Thousands of frames. Dozens of imaging sessions. Years of data.",
            question: "But which nights produced your best results? Which setup performs best? Which filters deliver the highest quality data?"
        },
        // Real Dataset
        realdata: {
            title: "Real Imaging Dataset Analysis",
            subtitle: "Dataset analyzed with AstroIndexer",
            frames: { label: "Frames Indexed" },
            nights: { label: "Imaging Nights" },
            seeing: { label: "Best Seeing" },
            fwhm: { label: "Average FWHM" },
            setup: { value: "APO 94mm + QHY268M", label: "Most Productive Setup" },
            months: { value: "May, Jun, Sep", label: "Best Imaging Months" },
            caption: "All metrics extracted automatically from FITS headers and quality analysis. No manual data entry."
        },
        equipperf: {
            title: "Compare Your Setups Across Years of Data",
            subtitle: "AstroIndexer analyzes thousands of frames across multiple sessions and equipment combinations, so you can compare performance across your entire dataset instead of judging one night at a time.",
            comparison: {
                label: "Equipment Performance Comparison",
                desc: "Compare FWHM, SNR, star counts, and quality trends across setups. See moon impact alongside your quality timeline."
            },
            baseline: {
                label: "Baseline Metrics Comparison",
                desc: "See statistical baselines and variation ranges for each telescope and camera combination to understand what consistently performs best."
            },
            callout: {
                title: "Best Performing Combination",
                desc: "AstroIndexer automatically identifies your strongest telescope, camera, and filter combination based on quality-weighted analysis across all sessions."
            }
        },
        audience: {
            title: "Who AstroIndexer Is Built For",
            labels: [
                "Astrophotographers",
                "Capture Workflow Users",
                "Processing-Focused Imagers",
                "Observatory Owners"
            ],
            items: [
                "Managing thousands of frames across years of imaging.",
                "Running NINA, Voyager, or APT and needing real data intelligence.",
                "Using PixInsight or AstroPixelProcessor and wanting frame-level quality insights.",
                "Tracking equipment performance across home or remote setups over time."
            ]
        },
        ecosystem: {
            title: "Works With Your Existing Workflow",
            subtitle: "AstroIndexer complements the tools you already use",
            capture: { label: "Capture", tools: "NINA \u00b7 Voyager \u00b7 APT" },
            process: { label: "Process", tools: "PixInsight · APP" },
            intelligence: { label: "Data Intelligence" }
        },
        why: {
            title: "Why AstroIndexer Exists",
            text1: "Astrophotographers accumulate thousands of frames across years of imaging. But answering simple questions is surprisingly difficult:",
            questions: [
                "Which nights had the best seeing?",
                "Which telescope and camera combination performs best?",
                "Which filters produce the highest quality data?",
                "How has my imaging improved over time?"
            ],
            text2: "AstroIndexer analyzes your entire imaging history to reveal those answers automatically.",
            builder: "Built by an astrophotographer who wanted insight from years of imaging data \u2014 not more folders, spreadsheets, and guesswork."
        },
        trust: {
            title: "Built for Privacy and Ownership",
            items: [
                "One-time purchase \u2014 no subscription",
                "Runs locally on your computer",
                "No cloud upload \u2014 your data stays private",
                "No internet required \u2014 works at remote dark sites",
                "Continuous development \u2014 new features released regularly",
                "Community feedback shapes the roadmap"
            ]
        },
        workflow: {
            title: "From Folders to Insights in 5 Steps",
            steps: [
                "Point AstroIndexer at your imaging folders",
                "Autopilot scans and indexes all frames",
                "Quality analysis scores every image",
                "Imaging Intelligence discovers hidden patterns",
                "Insights reveal your best setups and conditions"
            ]
        },


        // Pricing Section
        pricing: {
            title: "Pricing",
            subtitle: "Try AstroIndexer free for 14 days or buy Professional. Standard is planned.",
            total: "Paddle shows the final total, including any applicable tax, before you pay.",
            trial: {
                desktop: "Request a free 14-day desktop trial for up to 10 objects",
                title: "Free Trial",
                price: "Free",
                duration: "14 days from issue",
                features: [
                    "License file sent by email",
                    "Up to 10 astronomical objects",
                    "Unlimited images of those objects",
                    "Quality Analysis and Imaging Intelligence",
                    "Getting Started video lesson",
                    "No account or credit card required"
                ],
                cta: "Request free trial"
            },
            personal: {
                title: "Standard",
                price: "\u20ac49",
                duration: "planned one-time price",
                features: [
                    "Unlimited images",
                    "All core features",
                    "Equipment database",
                    "Session statistics & planning",
                    "Up to 3 devices for one user"
                ],
                cta: "Not yet available"
            },
            professional: {
                title: "Professional",
                price: "\u20ac89",
                duration: "one-time",
                badge: "Available now",
                features: [
                    "Unlimited objects and images",
                    "All core features",
                    "Advanced Quality Analysis",
                    "Imaging Intelligence",
                    "Custom equipment profiles",
                    "Up to 3 devices for one user",
                    "All video lessons"
                ],
                cta: "Buy Now"
            }
        },

        // Footer
        footer: {
            product: {
                title: "Product",
                links: {
                    features: "Features",
                    pricing: "Pricing",
                    changelog: "Changelog",
                    roadmap: "Roadmap"
                }
            },
            support: {
                title: "Support",
                links: {
                    documentation: "Documentation",
                    guides: "User Guides",
                    faq: "FAQ",
                    contact: "Contact Us"
                }
            },
            company: {
                title: "Company",
                links: {
                    about: "About",
                    blog: "Blog",
                    privacy: "Privacy Policy",
                    terms: "Terms of Service"
                }
            },
            legal: {
                title: "Legal",
                links: {
                    impressum: "Legal Notice",
                    privacy: "Privacy Policy",
                    terms: "Terms & Conditions",
                    eula: "License Agreement (EULA)",
                    withdrawal: "Right of Withdrawal"
                }
            },
            copyright: "\u00a9 2025 AstroIndexer. All rights reserved."
        }
    },

    de: {
        // Navigation
        nav: {
            whatis: "Überblick",
            features: "Funktionen",
            mobile: "Mobile-App",
            whatsnew: "Neuheiten",
            pricing: "Preise",
            documentation: "Dokumentation",
            faq: "FAQ",
            changelog: "Änderungsprotokoll",
            support: "Support",
            download: "Herunterladen"
        },

        // Hero Section
        hero: {
            title: "AstroIndexer",
            subtitle: "Verstehe deine Astrofotografie",
            description: "AstroIndexer analysiert deine Aufnahmehistorie und zeigt Equipment-Performance, Seeing-Muster und was deine Ergebnisse wirklich verbessert.",
            platforms: "L\u00e4uft lokal auf deinem Computer",
            cta: {
                download: "Version 1.0 laden",
                learnMore: "Mehr erfahren"
            },
            scroll: "Weiter scrollen",
            priceTeaser: "14 Tage gratis · 10 Objekte · Professional einmalig 89\u00a0€"
        },

        // Features Section
        features: {
            title: "Leistungsstarke Funktionen für Astrofotografen",
            subtitle: "Alles, was Sie brauchen, um Ihre astronomischen Bilddaten zu organisieren, analysieren und verstehen",
            badge: {
                standard: "Kernfunktion",
                pro: "Pro",
                new: "Neu"
            },
            items: {
                organization: {
                    title: "Intelligente Organisation",
                    description: "7-stufige Scan-Pipeline extrahiert 93+ Felder aus FITS- und XISF-Headern. Unterst\u00fctzt SeeStar Smart-Teleskope, NINA CSV-Integration und Stacked-Image-Erkennung."
                },
                gallery: {
                    title: "Galerie & Dateibrowser",
                    description: "Durchsuchen Sie große Sammlungen und filtern Sie Aufnahmen nach Qualität, Ausrüstung oder Mondphase."
                },
                equipment: {
                    title: "Equipment Manager",
                    description: "Auto-Erkennung aus FITS-Headern mit automatischer Filtererkennung, Gain/Offset-Erkennung, QE-Sensorkurven, Kalibrationsbibliothek und Bortle Himmelshelligkeit-Einstellungen."
                },
                statistics: {
                    title: "Statistiken & Berichte",
                    description: "Session-Statistiken, Belichtungsstunden nach Ziel und Filter, Equipment-Leistungsbaselines und Qualit\u00e4tsverteilungsanalyse."
                },
                planning: {
                    title: "Aufnahmeplaner",
                    description: "Equipment-bewusste Zielempfehlungen basierend auf Ihrer Optik, Standort, Jahreszeit und Himmelsbedingungen. 5-Stufen-Projekt-Pipeline mit Smart Plan Bewertung und Mondanalyse."
                },
                catalogue: {
                    title: "Katalog-Fortschritt",
                    description: "Fortschritt \u00fcber 26+ astronomische Kataloge verfolgen: Messier, NGC, IC, Caldwell und Sharpless mit farbcodierten visuellen Rastern."
                },
                autopilot: {
                    title: "Autopilot-Pipeline",
                    description: "Ein-Klick-Workflow: Ordner scannen, Equipment erkennen, Kalibrationssets erstellen, Qualit\u00e4tsanalyse und Bild-Intelligenz in einer Pipeline."
                },
                integration: {
                    title: "PixInsight & AstroBin",
                    description: "AstroBin Galerie-Synchronisation mit Ver\u00f6ffentlichungs-Badges und Aufnahmedaten-Push. PixInsight AutoIntegrate Export mit Kombinationsmodus-Auswahl."
                },
                celestial: {
                    title: "Himmelsatlas & Sternkarte",
                    description: "Interaktiver Himmelsatlas mit FOV-Overlays und Mosaik-Positionierung, plus Sternkarte mit Ihrer Aufnahmeabdeckung am Himmel."
                },
                quality: {
                    title: "Qualit\u00e4tsanalyse",
                    description: "Bewerte deine Aufnahmen automatisch und finde die besten Frames f\u00fcr saubere, detailreiche Stacks. AstroIndexer erkennt Sch\u00e4rfe, Signal, Sternform, Hintergrundprobleme und typische Aufnahmefehler."
                },
                ml: {
                    title: "Bild-Intelligenz",
                    description: "Erkenne Muster in deiner Astrofotografie: Welche N\u00e4chte, Filter, Setups und Bedingungen liefern wirklich die besten Ergebnisse - und wo versteckte Probleme deine Bildqualit\u00e4t bremsen."
                },
                aiinsights: {
                    title: "Lokale KI-Insights",
                    description: "Erhalte verst\u00e4ndliche Empfehlungen f\u00fcr Frame-Auswahl, Stacking und Equipment-Optimierung - standardm\u00e4\u00dfig lokal auf deinem Computer, mit optionaler Unterst\u00fctzung durch OpenAI oder Claude."
                },
                platesolver: {
                    title: "Integrierter Plate Solver",
                    description: "AstroIndexers eigener Plate Solver erkennt das Sternfeld, berechnet die WCS-L\u00f6sung und speichert native SIP-Verzeichnungskoeffizienten pro Frame \u2014 kein externes ASTAP oder astrometry.net n\u00f6tig. 18,6% schnellere mediane L\u00f6sungszeit als ASTAP."
                },
                stacking: {
                    title: "Stacking & Bildverarbeitung",
                    description: "Wählen Sie Frames anhand ihrer Qualität und Filterabdeckung aus. Stapeln und bearbeiten Sie die Aufnahmen in AstroIndexer oder übergeben Sie die Auswahl an PixInsight AutoIntegrate."
                },
                detector: {
                    title: "Objekt-Detektor",
                    description: "Annotiert jedes katalogisierte Objekt in einem gel\u00f6sten Frame \u2014 Galaxien, Sternhaufen und mehr \u2014 abgeglichen mit LEDA, SDSS, MCG und 2MASX, mit einer \u00dcbernehmen/Verwerfen-Fundliste."
                },
                loupe: {
                    title: "Inspect-Lupe",
                    description: "Prüfen Sie Sterne direkt in der Galerie bei 1:1. Bewegen Sie den Mauszeiger über die Aufnahme, um Sterngröße, Sternform, RGB-Werte und Histogramm zu sehen."
                },
                backfocus: {
                    title: "Backfocus Manager",
                    description: "Bauen Sie Ihren Abbildungszug aus einem Hersteller-Inventar, sehen Sie ihn ma\u00dfstabsgetreu und erhalten Sie die genaue Spacer-Kombination f\u00fcr den erforderlichen Backfocus jedes Sensors \u2014 mit einem Unter-/Im-Bereich-/\u00dcber-Toleranzband."
                },
                mobile: {
                    title: "Mobile Companion-Apps",
                    description: "Durchsuchen Sie Ihren Katalog, pr\u00fcfen Sie Aufnahmestatistiken pro Objekt und sehen Sie Scan-, QA- und ML-Status vom Feld oder vom Sofa aus. Verf\u00fcgbar f\u00fcr iOS und Android."
                }
            }
        },

        press: {
            title: "In der Presse",
            summary: "In seiner Vorschau auf AstroIndexer 1.0 zeigt Trey Abbe, wie Qualitätsanalyse und Imaging Intelligence bei der Auswahl der besten Aufnahmen aus mehreren Nächten helfen.",
            link: "Artikel bei ScopeTrader lesen (Englisch)",
            date: "11. Dezember 2026"
        },

        releases: {
            cta: "Neu in 1.0",
            highlights: "Highlights von AstroIndexer 1.0",
            date: "31. Dezember 2026",
            subtitle: "Neuerungen in AstroIndexer von den ersten Betaversionen bis zur stabilen Version.",
            stable: "Stabile Version",
            intro: "AstroIndexer 1.0 ist die erste stabile Version für Windows, macOS und Linux.",
            gpu: "Unter Windows und Linux können Sie mit kompatiblen NVIDIA- und AMD-Grafikkarten die GPU-Beschleunigung (Beta) nutzen. Sie ist standardmäßig ausgeschaltet.",
            calibration: "AstroIndexer berücksichtigt den Sensorausschnitt bei der Kalibrierung. Sie können Kalibrierungssätze für mehrere Sitzungen und Masterframes für FITS und XISF verwenden.",
            gallery: "Legen Sie fest, was auf den Galeriekarten erscheint, und entdecken Sie fünf neu gestaltete Berichtsansichten.",
            help: "Öffnen Sie Videolektionen über den Willkommensbildschirm oder die Hilfe. Das Offline-Handbuch gibt es jetzt auch auf Deutsch und Spanisch. Die Sprache lässt sich ohne Neustart wechseln.",
            improved: "Verbessert",
            scan: "Die Vorschau unterstützt PSD- und PSB-Dateien. Sie können einen Scan schon während der Dateisuche abbrechen.",
            update: "Vor dem Update",
            library: "Version 1.0 öffnet Bibliotheken, die mit RC6 (27.8.0) oder neuer erstellt wurden. Ältere Bibliotheken lassen sich nicht aktualisieren.",
            scores: "Um ältere und aktuelle Qualitätswerte zu vergleichen, analysieren Sie die betreffenden Aufnahmen noch einmal gemeinsam.",
            build: "Build",
            builds: "Builds",
            rc7Date: "12. Dezember 2026",
            rc7: "Autopilot zeigt vor dem Start Ordnergröße und Bildanzahl an. Sie können zunächst nur Ihr Archiv einlesen oder gezielt die letzte Nacht stacken. Auf den Galeriekarten bestimmen Sie selbst, welche Angaben erscheinen.",
            rc6Date: "28. November 2026",
            rc6: "Sehen Sie sich vor dem Stacken die Verarbeitungsschritte an und kombinieren Sie H-Alpha mit RGB- oder LRGB-Daten. Der Update-Assistent prüft Downloads und hilft nach einem unterbrochenen Update. Update 3 ergänzt eine bebilderte Tour mit 14 Stationen auf Deutsch, Englisch und Spanisch.",
            rc5Date: "22. November 2026",
            rc5: "Die neue Galerie gibt Ihren Bildern mehr Platz. Öffnen Sie die Aufnahmen zu einem Analyseergebnis und kehren Sie zur selben Ansicht zurück. Sie können ausgewählte Aufnahmen direkt in AstroIndexer stacken und das Ergebnis bearbeiten.",
            rc4Date: "7. September 2026",
            rc4: "Qualitätsanalyse und automatische Verschlagwortung laufen schneller. Der Planer zeigt Objekthöhe, Mondposition und Dunkelheit neben Ihrem Zeitplan. Wechseln Sie zwischen guten, abgelehnten und noch zu prüfenden Aufnahmen.",
            rc3Date: "23. August 2026",
            rc3: "Importieren Sie Aufnahmedaten von DWARF-Smart-Teleskopen und prüfen Sie markierte Aufnahmen nach Aufnahmenacht.",
            rc2Date: "24. Juli 2026",
            rc1Date: "28. Juni 2026",
            newsletter: "RC1-Newsletter lesen"
        },

        rc1: {
            platesolver: {
                title: "Ein integrierter Plate Solver",
                description: "Kein Auslagern an ein externes Tool mehr. AstroIndexers eigener Plate Solver erkennt das Sternfeld, berechnet die WCS-Lösung und speichert native SIP-Verzeichnungskoeffizienten direkt beim Frame. Im aktuellen Rohbild-Benchmark erreichte er eine 18,6% niedrigere mediane Lösungszeit als ASTAP.",
                points: [
                    "Natives WCS mit vollständigem SIP-Verzeichnungsmodell, pro Frame erfasst",
                    "Keine externe astrometry.net- oder ASTAP-Installation zu konfigurieren oder zu pflegen",
                    "18,6% niedrigere mediane Lösungszeit als ASTAP im aktuellen Rohbild-Benchmark",
                    "Lösungen in Ihrer Bibliothek gespeichert, bereit für Framing und Mosaike"
                ]
            },
            loupe: {
                title: "Jedes Frame begutachten mit der Inspect-Lupe",
                description: "Vergleichen Sie mit der Lupe die Sterne in der Bildmitte und in den Ecken. Messwerte und Histogramm sehen Sie direkt in der Galerie.",
                points: [
                    "Live FWHM, HFR, Exzentrizität und SNR, während Sie über das Frame fahren",
                    "PSFSNR- und PSFSW-Schätzwerte nebeneinander ansehen",
                    "RGB-Pixelwerte und ein RGB-Histogramm mit Log- und Perzentil-Umschaltung",
                    "Fit-, 1:1- und WCS-Inspektionsmodi für schnelle Triage"
                ]
            },
            stacking: {
                title: "Stapeln und Bearbeiten in AstroIndexer",
                description: "Wählen Sie anhand der gemessenen Bildqualität und Filterabdeckung die Frames für Ihren Stack aus. Prüfen Sie die Auswahl, stapeln und bearbeiten Sie die Aufnahmen in AstroIndexer oder übergeben Sie die ausgewählten Frames an PixInsight AutoIntegrate.",
                points: [
                    "QA-gesteuerte Frame-Auswahl in Exzellent / Gut / Akzeptabel / Ausschuss, filterbalanciert",
                    "Automatisches PixInsight-Stacking via AutoIntegrate, mit RC-Astro-Tool-Erkennung (BlurX / StarX / NoiseX)",
                    "Integriertes Stacking und integrierte Bildverarbeitung mit der AstroIndexer Processing Suite",
                    "Fertige Sequenzen für OSC, Breitband (LRGB / RGB) und Schmalband (SHO / HOO)",
                    "Presets für jedes Ziel: Default Stack, Deep Stack, Sharp Focus"
                ]
            },
            detector: {
                title: "Jedes Objekt im Frame erkennen",
                description: "Richten Sie den Objekt-Detektor auf ein beliebiges gelöstes Frame und er annotiert jedes gefundene katalogisierte Objekt — Galaxien, Sternhaufen und mehr — abgeglichen mit LEDA, SDSS, MCG und 2MASX, mit einer Übernehmen/Verwerfen-Fundliste und Objekt-Thumbnails.",
                points: [
                    "Katalog-gestützte Erkennung gegen LEDA, SDSS, MCG, 2MASX, NVSS und mehr",
                    "Jeder Fund auf dem Frame annotiert und mit Klasse, Katalog und Position gelistet",
                    "Nutzt Ihre WCS-Lösung für präzise Identifikation",
                    "Funde übernehmen oder verwerfen, dann exportieren"
                ]
            },
            overlay: {
                title: "Teilbare Bilder mit Overlays exportieren",
                description: "Verwandeln Sie Ihre bearbeiteten Ergebnisse in postfertige Bilder. Image Overlay Export legt Aufnahmedaten, Objektinfos, eine Minimap und Ihr eigenes Branding direkt auf jedes Frame und exportiert dann Ihre gesamte Bibliothek im Stapel in der von Ihnen gewählten Größe.",
                points: [
                    "Aufnahme-, Objekt-, Minimap- und Branding-Overlays",
                    "Stapelexport über Ihre gesamte Bibliothek in gewählter Breite",
                    "Signatur-Preset für einen konsistenten, gebrandeten Look",
                    "Nach bester Bewertung sortiert, bereit zum Teilen"
                ]
            },
            backfocus: {
                title: "Stellen Sie Ihren Abbildungszug ein, bevor Sie rausgehen",
                description: "Der Backfocus Manager ist erwachsen geworden. Bauen Sie Ihren Zug aus einem Hersteller-Inventar, sehen Sie ihn maßstabsgetreu und erhalten Sie die genaue Spacer-Kombination für den erforderlichen Backfocus jedes Sensors — mit einem Unter-/Im-Bereich-/Über-Band, damit Sie sofort wissen, wann Sie in Toleranz sind.",
                points: [
                    "Maßstabsgetreues Abbildungszug-Diagramm von der Optik bis zur Sensorebene",
                    "Filterglas-Kompensation in die Abstandsberechnung eingerechnet",
                    "Spacer-Solver, der die Kombination zum Ziel-Backfocus benennt",
                    "Checkliste für das Teleskop exportieren"
                ]
            },
            mobile: {
                title: "Ihre Bibliothek in Ihrer Tasche",
                description: "AstroIndexer hat jetzt Companion-Apps für iOS und Android. Durchsuchen Sie Ihren Katalog, prüfen Sie Aufnahmestatistiken pro Objekt und sehen Sie Scan-, QA- und ML-Status zu jedem Ziel — vom Feld oder vom Sofa aus.",
                points: [
                    "Aufnahme-Zusammenfassung pro Objekt: Gesamtbelichtung, Frames, Rig und Zeitraum",
                    "Scan / Rig / QA / ML / Image Pipeline-Status auf einen Blick",
                    "Objektvorschauen aus Ihrer indexierten Bibliothek synchronisiert"
                ],
                ios: "iOS — jetzt live im App Store",
                android: "Android — bei Google Play erhältlich"
            }
        },

        // Details Section (feature showcases)
        details: {
            title: "AstroIndexer in Aktion",
            subtitle: "Leistungsstarke Werkzeuge für ambitionierte Astrofotografen",
            gallery: {
                title: "Galerie & Dateibrowser",
                description: "Navigieren Sie vom Katalog bis zur einzelnen Aufnahme. Filtern Sie nach Ausrüstung oder Aufnahmenacht.",
                points: [
                    "Durch Vorschaubilder in großen Bibliotheken blättern",
                    "Intelligente Filter mit hierarchischen Kategorien",
                    "AstroBin Veröffentlichungs-Badges auf Zielkarten",
                    "Qualitäts-, Kalibrations- und Filter-Badges auf einen Blick"
                ]
            },
            index: {
                title: "Übersicht & Index",
                description: "Ihre Kommandozentrale für alle Aufnahmedaten. Sammlungsstatistiken, Equipment-Leistung, letzte Sitzungen und AstroBin-Sync-Status auf einen Blick.",
                points: [
                    "Vollständige Sammlungsstatistiken mit Zielanzahlen",
                    "Equipment-Leistungsübersicht pro Setup",
                    "AstroBin Veröffentlichungsstatus für jedes Ziel",
                    "Schnellzugriff auf aktuelle Scan-Sitzungen"
                ]
            },
            autopilot: {
                title: "Ein-Klick Autopilot-Einrichtung",
                description: "Richten Sie AstroIndexer auf Ihren Aufnahmeordner und lassen Sie den Autopilot alles erledigen: Scannen, Equipment-Erkennung, Tagging, Kalibrationsset-Erstellung, Gain/Offset-Setup, Qualitätsanalyse und Bild-Intelligenz -- alles in einer automatisierten Pipeline.",
                points: [
                    "Scannt und indexiert alle FITS/XISF-Dateien automatisch",
                    "Auto-Erkennung von Equipment, Erstellung von Kalibrationssets, Gain/Offset-Befüllung",
                    "Optionale Qualitätsanalyse (FWHM, HFR, Sternerkennung) im gleichen Durchlauf",
                    "Optionale Bild-Intelligenz (Mustererkennung, Stacking-Empfehlungen)",
                    "Optionales PixInsight Auto-Stacking via AutoIntegrate"
                ]
            },
            quality: {
                title: "Qualitätsanalyse",
                description: "Vergleichen Sie Ihre Aufnahmen vor dem Stacken. Prüfen Sie Sterngröße, Sternform und Signal sowie Aufnahmen mit Hinweisen auf Wolken oder Fokusprobleme.",
                points: [
                    "FWHM, HFR und Exzentrizität verschiedener Aufnahmen vergleichen",
                    "Bewertungen und Warnungen gemeinsam prüfen",
                    "Mehrere Aufnahmen in einem Durchgang analysieren",
                    "Sensor-Heatmaps mit FWHM, SNR und Aberrationen über das Feld"
                ]
            },
            equipment: {
                title: "Equipment Manager",
                description: "Auto-Erkennung von Teleskopen, Kameras und Filtern aus Ihren FITS-Headern. Automatische Filtererkennung, Gain/Offset-Erkennung, QE-Sensorkurven, Kalibrationsbibliothek mit Zielverknüpfung und Standort-Konfiguration.",
                points: [
                    "Automatische Filtererkennung (Breitband, Schmalband, Spezial) und Gain/Offset-Erkennung aus FITS-Headern",
                    "QE-Kurven für IMX183, IMX294, IMX455, IMX585 und 5 weitere Sensoren mit Auto-Import",
                    "Kalibrationsbibliothek: Automatisch erstellte Sets mit Temperatur/Gain-Abgleich, verknüpft mit Aufnahmezielen",
                    "Standort-Einstellungen mit Bortle-Klasse (1-9), SQM-Berechnung und AstroBin Equipment-Sync",
                    "SeeStar S50, S30 und S30 Pro Smart-Teleskop-Unterstützung"
                ]
            },
            planner: {
                title: "Aufnahmeplaner",
                description: "Empfiehlt geeignete Ziele basierend auf Ihren Equipment-Fähigkeiten, Beobachtungsstandort, Jahreszeit und Himmelsbedingungen. 5-Stufen-Projekt-Pipeline mit Smart Plan Bewertung.",
                points: [
                    "Equipment-bewusste Eignungsbewertung: Abgleich von Zielen mit Brennweite, Sensor und Gesichtsfeld",
                    "Standort- und saisonbewusst: Höhe, Sichtbarkeitsfenster und Beste-Monat-Berechnung",
                    "Mondeinfluss-Analyse mit filterspezifischen Sicherheits-Schwellenwerten",
                    "QE-basierte Belichtungsempfehlungen pro Filter",
                    "NINA XML-Export und Telescopius CSV-Export"
                ]
            },
            skyatlas: {
                title: "Himmelsatlas",
                description: "Interaktiver Himmelsatlas mit Gesichtsfeld-Overlays, die genau zeigen, was Ihr Equipment aufnimmt. Planen Sie Mosaik-Panels, prüfen Sie den Bildausschnitt und entdecken Sie neue Ziele.",
                points: [
                    "FOV-Overlay passend zu Ihrem Equipment",
                    "Mosaik-Panel-Positionierung und -Planung",
                    "Plate-Solving Integration",
                    "Zielsuche mit Katalog-Kreuzreferenz"
                ]
            },
            celestial: {
                title: "Interaktive Sternkarte",
                description: "Visualisieren Sie Ihre gesamte Aufnahmesammlung auf einer interaktiven Himmelskarte. Erkennen Sie Abdeckungslücken, planen Sie zukünftige Sitzungen und erkunden Sie Ihre Astrofotografie-Reise.",
                points: [
                    "Interaktive 3D-Himmelsvisualisierung",
                    "Abdeckungs-Heatmap-Overlay",
                    "Objektverfolgung und -planung",
                    "Positionsaktualisierungen in Echtzeit"
                ]
            },
            astrobin: {
                title: "AstroBin Integration",
                description: "Synchronisieren Sie Ihre AstroBin-Galerie mit automatischer Katalog-ID-Zuordnung. Sehen Sie, welche Ziele veröffentlicht sind, pushen Sie Aufnahmedaten und zeigen Sie Veröffentlichungs-Badges in Ihrer lokalen Galerie.",
                points: [
                    "Ein-Klick Galerie-Synchronisation mit Auto-Zuordnung",
                    "Veröffentlichungs-Badges auf Galerie-Vorschaubildern",
                    "Sub-Frame-Anzahlen und Filterdaten an AstroBin senden",
                    "Offline-Browsing mit zwischengespeicherten Daten",
                    "Equipment-Presets — Teleskop-, Kamera-, Montierungs-, Filter- und Zubehör-Setups aus Ihrem AstroBin-Profil synchronisieren"
                ]
            },
            stacking: {
                title: "Stacking Advisor",
                description: "Vergleichen Sie die Qualität und Anzahl der Aufnahmen pro Filter. Prüfen Sie vor dem Export nach AutoIntegrate die Farbpalette, die zu Ihren Filtern und Ihrem Aufnahmeziel vorgeschlagen wird.",
                points: [
                    "Intelligente Paletten-Auswahl: SHO, HOO, LRGB, Dynamic SHO und mehr",
                    "Frame-Qualitätsstufen: Exzellent, Gut, Schlecht mit Filter-Balance",
                    "StarXTerminator + RGB Breitband-Stern-Rekombination Workflow",
                    "Ein-Klick Export zu PixInsight AutoIntegrate JSON"
                ]
            },
            catalogue: {
                title: "Katalog-Fortschrittsverfolgung",
                description: "Verfolgen Sie Ihren Fortschritt durch 26+ astronomische Kataloge inkl. Messier (110), NGC (7.840), IC (5.386), Caldwell, Sharpless und mehr mit farbkodierten Rastern.",
                points: [
                    "Grün = bearbeitet, Gelb = nur Rohdaten, Grau = nicht aufgenommen",
                    "Katalogübergreifende Alias-Auflösung (M42 = NGC 1976)",
                    "Kontextmenü: Vorschau, in Galerie öffnen, SIMBAD-Abfrage",
                    "Fortschrittsprozent pro Katalog"
                ]
            }
        },

        // Imaging Intelligence Section
        ml: {
            title: "Bild-Intelligenz",
            subtitle: "Was zeichnet Ihre besten Aufnahmenächte aus?",
            dashboard: {
                title: "Bild-Intelligenz Dashboard",
                description: "Vergleichen Sie Ihre Aufnahmenächte und prüfen Sie, wie Mondlicht, Temperatur und Ausrüstung Ihre Bilder beeinflussen. Sehen Sie sich die Messwerte an, bevor Sie Ihren Aufbau ändern.",
                points: [
                    "Wiederkehrende Muster in Ihren Aufnahmen erkennen",
                    "Konfidenz-bewertete Erkenntnisse mit konkreten Maßnahmen",
                    "KI-gestützte Zusammenfassungen via GPT-4o oder Claude"
                ]
            },
            heatmap: {
                title: "Sensor-Leistungs-Heatmap",
                description: "Räumliche Qualitätskarten über Ihren Sensor zeigen Tilt, Koma, Astigmatismus und Vignettierungsmuster, die in Einzelmetrik-Ansichten unsichtbar sind.",
                points: [
                    "FWHM-, SNR- und Sterndichte-Karten über das Feld",
                    "Aberrationserkennung: Koma, Astigmatismus, Feldkrümmung",
                    "Defekte-Pixel- und Vignettierungsanalyse"
                ]
            },
            exposure: {
                title: "Belichtungs- & SNR-Analyse",
                description: "QE-basierte Belichtungsempfehlungen unter Verwendung der tatsächlichen Quanteneffizienz Ihres Sensors bei jeder Filterwellenlänge. Datenbasiert, nicht aus Faustregeln.",
                points: [
                    "QE-basierte Signal-Rausch-Berechnungen",
                    "Belichtungsoptimierung pro Filter",
                    "Integrationszeit-Planung pro Ziel"
                ]
            },
            patterns: {
                title: "Umgebungs- & Optik-Muster",
                description: "Erkennt bimodale Seeing-Verteilungen, Wolkendecke-Einfluss, Himmelshintergrund-Trends, Feldkrümmungs-Signaturen, Sensor-Tilt und optische Degradation über Zeit.",
                points: [
                    "Bimodale Seeing-Erkennung und Schwellenwerte",
                    "Mondeinfluss-Analyse: Breitband vs. Schmalband",
                    "Optische Qualitätsentwicklung über Sitzungen"
                ]
            },
            session: {
                title: "Sitzungs- & Equipment-Analyse",
                description: "Vergleichen Sie Sitzung für Sitzung die Qualität, verfolgen Sie Equipment-Leistung über Zeit und identifizieren Sie Ihre besten Aufnahmezeiten und Equipment-Konfigurationen.",
                points: [
                    "Identifikation optimaler Aufnahmezeiten",
                    "Equipment-Degradations-Tracking",
                    "Wochentag- vs. Wochenend-Qualitätsanalyse"
                ]
            },
            insights: {
                title: "KI-generierte Erkenntnisse",
                description: "Lesen Sie verständliche Zusammenfassungen Ihrer Aufnahmemuster und Vorschläge zur Überprüfung von Equipment und Aufnahmeeinstellungen. Erstellen Sie die Analyse lokal oder nutzen Sie einen optionalen Anbieter. Das Beispiel zeigt die zugrunde liegenden Messwerte für WR 134.",
                points: [
                    "Personalisierte Verbesserungsempfehlungen",
                    "Equipment-spezifische Optimierungstipps",
                    "Filter- und Zielstrategie-Beratung"
                ]
            }
        },

        // Download Section
        download: {
            title: "AstroIndexer herunterladen",
            subtitle: "Kostenlos testen, verf\u00fcgbar f\u00fcr alle Plattformen",
            windows: {
                detail: "Installer (.exe) \u00b7 Windows 10+"
            },
            macos: {
                detail: "Apple silicon (.pkg) \u00b7 macOS 26+"
            },
            linux: {
                detail: "Archiv (.tar.gz) \u00b7 Ubuntu 22.04+"
            },
            note: "Fordern Sie zum Testen eine kostenlose Lizenz für 14 Tage und bis zu 10 Objekte an. Sie erhalten die Lizenzdatei per E-Mail."
        },

        // Imaging Insights (merged proof block)
        insights: {
            title: "Ihre Daten erz\u00e4hlen eine Geschichte",
            subtitle: "Echte Messwerte eines einzelnen Astrofotografen \u2014 automatisch aus FITS-Headern und Qualit\u00e4tsanalyse extrahiert.",
            cards: {
                frames: {
                    value: "1.909",
                    label: "Frames indexiert",
                    detail: "Jedes Frame tr\u00e4gt zu einem tieferen Leistungsprofil bei."
                },
                sessions: {
                    value: "62",
                    label: "Aufnahmen\u00e4chte",
                    detail: "Jede Session f\u00fcgt Kontext zu Ihren Langzeitergebnissen hinzu."
                },
                seeing: {
                    value: '1,9"',
                    label: "Bestes Seeing",
                    detail: "Automatisch \u00fcber Ihre gesamte Aufnahmehistorie erfasst."
                },
                fwhm: {
                    value: '2,7"',
                    label: "Durchschnittlicher FWHM",
                    detail: "Gemessen per Moffat-PSF-Fitting \u00fcber alle analysierten Frames."
                },
                setup: {
                    value: "APO 94mm + QHY268M",
                    label: "Produktivstes Setup",
                    detail: "Nach qualit\u00e4tsgewichteten Aufnahmestunden."
                },
                months: {
                    value: "Mai, Jun, Sep",
                    label: "Beste Aufnahmemonate",
                    detail: "Basierend auf historischen Qualit\u00e4tswerten."
                }
            },
            caption: "Ihre Insights werden aus Ihren eigenen Sessions generiert. Keine manuelle Dateneingabe n\u00f6tig."
        },

        problem: {
            lead: "Thousands of frames. Dozens of imaging sessions. Years of data.",
            question: "Aber welche N\u00e4chte lieferten die besten Ergebnisse? Welches Setup performt am besten? Welche Filter liefern die h\u00f6chste Datenqualit\u00e4t?"
        },
        realdata: {
            title: "Analyse eines realen Bilddatensatzes",
            subtitle: "Datensatz analysiert mit AstroIndexer",
            frames: { label: "Frames indexiert" },
            nights: { label: "Aufnahmen\u00e4chte" },
            seeing: { label: "Bestes Seeing" },
            fwhm: { label: "Durchschnittlicher FWHM" },
            setup: { value: "APO 94mm + QHY268M", label: "Produktivstes Setup" },
            months: { value: "Mai, Jun, Sep", label: "Beste Aufnahmemonate" },
            caption: "Alle Messwerte automatisch aus FITS-Headern und Qualit\u00e4tsanalyse extrahiert. Keine manuelle Dateneingabe."
        },
        equipperf: {
            title: "Vergleiche deine Setups \u00fcber Jahre hinweg",
            subtitle: "AstroIndexer analysiert Tausende von Frames \u00fcber mehrere Sessions und Equipment-Kombinationen, sodass du die Performance \u00fcber deinen gesamten Datensatz vergleichen kannst \u2014 statt jede Nacht einzeln zu beurteilen.",
            comparison: {
                label: "Equipment-Performance-Vergleich",
                desc: "Vergleiche FWHM, SNR, Sternanzahl und Qualitätsverläufe deiner Setups. Die Zeitleiste zeigt auch den Einfluss des Mondes."
            },
            baseline: {
                label: "Baseline-Metrik-Vergleich",
                desc: "Statistische Baselines und Variationsbereiche f\u00fcr jede Teleskop- und Kamera-Kombination, um zu verstehen, was konstant am besten performt."
            },
            callout: {
                title: "Beste Equipment-Kombination",
                desc: "AstroIndexer identifiziert automatisch deine st\u00e4rkste Teleskop-, Kamera- und Filter-Kombination basierend auf qualit\u00e4tsgewichteter Analyse \u00fcber alle Sessions."
            }
        },
        audience: {
            title: "F\u00fcr wen AstroIndexer entwickelt wurde",
            labels: [
                "Astrofotografen",
                "Aufnahme-Workflow-Nutzer",
                "Verarbeitungsorientierte Imager",
                "Sternwarten-Besitzer"
            ],
            items: [
                "Verwalten Tausende von Frames \u00fcber Jahre hinweg.",
                "Nutzen NINA, Voyager oder APT und brauchen echte Daten-Intelligenz.",
                "Verarbeiten in PixInsight oder AstroPixelProcessor und wollen Frame-Level-Qualit\u00e4tseinblicke.",
                "Verfolgen Equipment-Performance \u00fcber Heim- oder Remote-Setups \u00fcber die Zeit."
            ]
        },
        ecosystem: {
            title: "Arbeitet mit deinem bestehenden Workflow",
            subtitle: "AstroIndexer erg\u00e4nzt die Tools, die du bereits nutzt",
            capture: { label: "Aufnahme", tools: "NINA \u00b7 Voyager \u00b7 APT" },
            process: { label: "Verarbeitung", tools: "PixInsight · APP" },
            intelligence: { label: "Daten-Intelligenz" }
        },
        why: {
            title: "Warum AstroIndexer existiert",
            text1: "Astrofotografen sammeln Tausende von Aufnahmen \u00fcber Jahre. Aber einfache Fragen zu beantworten ist \u00fcberraschend schwierig:",
            questions: [
                "Welche N\u00e4chte hatten das beste Seeing?",
                "Welche Teleskop-Kamera-Kombination liefert die besten Ergebnisse?",
                "Welche Filter erzeugen die h\u00f6chste Datenqualit\u00e4t?",
                "Wie hat sich meine Bildqualit\u00e4t \u00fcber die Zeit verbessert?"
            ],
            text2: "AstroIndexer analysiert deine gesamte Aufnahmehistorie und liefert diese Antworten automatisch.",
            builder: "Entwickelt von einem Astrofotografen, der Erkenntnisse aus jahrelangen Aufnahmedaten wollte \u2014 nicht noch mehr Ordner, Tabellen und Ratespiele."
        },
        trust: {
            title: "Privatsph\u00e4re und Eigenverantwortung",
            items: [
                "Einmaliger Kauf \u2014 kein Abo",
                "L\u00e4uft lokal auf deinem Computer",
                "Kein Cloud-Upload \u2014 deine Daten bleiben privat",
                "Kein Internet erforderlich \u2014 funktioniert an entlegenen Beobachtungsorten",
                "Kontinuierliche Weiterentwicklung \u2014 regelm\u00e4\u00dfig neue Features",
                "Community-Feedback bestimmt die Roadmap"
            ]
        },
        workflow: {
            title: "Von Ordnern zu Erkenntnissen in 5 Schritten",
            steps: [
                "AstroIndexer auf deine Aufnahmeordner zeigen",
                "Autopilot scannt und indexiert alle Frames",
                "Qualit\u00e4tsanalyse bewertet jedes Bild",
                "Bild-Intelligenz entdeckt verborgene Muster",
                "Einblicke zeigen deine besten Setups und Bedingungen"
            ]
        },


        // Pricing Section
        pricing: {
            title: "Preise",
            subtitle: "Testen Sie AstroIndexer 14 Tage kostenlos oder kaufen Sie Professional. Standard ist geplant und noch nicht erhältlich.",
            total: "Paddle zeigt vor der Zahlung den Gesamtpreis einschließlich der anfallenden Steuern an.",
            trial: {
                desktop: "Kostenlose Desktop-Testlizenz für 14 Tage und bis zu 10 Objekte anfordern",
                title: "Kostenlose Testversion",
                price: "Kostenlos",
                duration: "14 Tage ab Ausstellung",
                features: [
                    "Lizenzdatei per E-Mail",
                    "Bis zu 10 astronomische Objekte",
                    "Beliebig viele Bilder dieser Objekte",
                    "Qualitätsanalyse und Bild-Intelligenz",
                    "Einführungsvideo",
                    "Kein Konto und keine Kreditkarte nötig"
                ],
                cta: "Testlizenz anfordern"
            },
            personal: {
                title: "Standard",
                price: "49\u00a0€",
                duration: "geplanter Einmalpreis",
                features: [
                    "Unbegrenzte Bilder",
                    "Alle Kernfunktionen",
                    "Equipment-Datenbank",
                    "Session-Statistiken & Planung",
                    "Bis zu 3 Geräte für eine Person"
                ],
                cta: "Noch nicht erhältlich"
            },
            professional: {
                title: "Professional",
                price: "89\u00a0€",
                duration: "einmalig",
                badge: "Jetzt erhältlich",
                features: [
                    "Unbegrenzt viele Objekte und Bilder",
                    "Alle Kernfunktionen",
                    "Erweiterte Qualit\u00e4tsanalyse",
                    "Bild-Intelligenz",
                    "Benutzerdefinierte Equipment-Profile",
                    "Bis zu 3 Geräte für eine Person",
                    "Alle Videolektionen"
                ],
                cta: "Jetzt kaufen"
            }
        },

        // Footer
        footer: {
            product: {
                title: "Produkt",
                links: {
                    features: "Funktionen",
                    pricing: "Preise",
                    changelog: "Änderungsprotokoll",
                    roadmap: "Roadmap"
                }
            },
            support: {
                title: "Support",
                links: {
                    documentation: "Dokumentation",
                    guides: "Benutzerhandbücher",
                    faq: "FAQ",
                    contact: "Kontakt"
                }
            },
            company: {
                title: "Unternehmen",
                links: {
                    about: "\u00dcber uns",
                    blog: "Blog",
                    privacy: "Datenschutz",
                    terms: "Nutzungsbedingungen"
                }
            },
            legal: {
                title: "Rechtliches",
                links: {
                    impressum: "Impressum",
                    privacy: "Datenschutz",
                    terms: "AGB",
                    eula: "Lizenzvertrag (EULA)",
                    withdrawal: "Widerruf"
                }
            },
            copyright: "\u00a9 2025 AstroIndexer. Alle Rechte vorbehalten."
        }
    },

    es: {
        // Navigation
        nav: {
            whatis: "Resumen",
            features: "Funciones",
            mobile: "App Móvil",
            whatsnew: "Novedades",
            pricing: "Precios",
            documentation: "Documentación",
            faq: "FAQ",
            changelog: "Registro de cambios",
            support: "Soporte",
            download: "Descargar"
        },

        // Hero Section
        hero: {
            title: "AstroIndexer",
            subtitle: "Comprende tu astrofotograf\u00eda",
            description: "AstroIndexer analiza tu historial de imagen para revelar rendimiento de equipo, patrones de seeing y lo que realmente mejora tus resultados.",
            platforms: "Funciona localmente en tu ordenador",
            cta: {
                download: "Descargar 1.0",
                learnMore: "Más Información"
            },
            scroll: "Desplázate",
            priceTeaser: "14 días gratis · 10 objetos · Professional 89\u00a0€ en un solo pago"
        },

        // Features Section
        features: {
            title: "Funciones Avanzadas para Astrofotógrafos",
            subtitle: "Todo lo que necesitas para organizar, analizar y comprender tus datos de imagen astron\u00f3mica",
            badge: {
                standard: "Básica",
                pro: "Pro",
                new: "Nuevo"
            },
            items: {
                organization: {
                    title: "Organizaci\u00f3n Inteligente",
                    description: "Pipeline de escaneo de 7 etapas que extrae 93+ campos de cabeceras FITS y XISF. Compatible con telescopios inteligentes SeeStar, integraci\u00f3n CSV de NINA y detecci\u00f3n de im\u00e1genes apiladas."
                },
                gallery: {
                    title: "Galer\u00eda y Explorador",
                    description: "Explora colecciones grandes y filtra las tomas por calidad, equipo o fase lunar."
                },
                equipment: {
                    title: "Gestor de Equipos",
                    description: "Auto-detecci\u00f3n desde cabeceras FITS con reconocimiento autom\u00e1tico de filtros, detecci\u00f3n de ganancia/offset, curvas QE, biblioteca de calibraci\u00f3n y configuraci\u00f3n de brillo Bortle."
                },
                statistics: {
                    title: "Estad\u00edsticas e Informes",
                    description: "Estad\u00edsticas de sesi\u00f3n, totales de exposici\u00f3n por objetivo y filtro, l\u00edneas base de rendimiento de equipo y an\u00e1lisis de distribuci\u00f3n de calidad."
                },
                planning: {
                    title: "Planificador de sesiones",
                    description: "Recomendaciones de objetivos basadas en su equipo, ubicaci\u00f3n, \u00e9poca del a\u00f1o y condiciones del cielo. Pipeline de proyectos de 5 estados con puntuaci\u00f3n Smart Plan y an\u00e1lisis lunar."
                },
                catalogue: {
                    title: "Completitud de Cat\u00e1logos",
                    description: "Seguimiento del progreso en 26+ cat\u00e1logos astron\u00f3micos: Messier, NGC, IC, Caldwell y Sharpless con cuadr\u00edculas visuales codificadas por colores."
                },
                autopilot: {
                    title: "Pipeline Autopilot",
                    description: "Flujo de trabajo automatizado: escanear carpetas, detectar equipo, crear sets de calibraci\u00f3n, ejecutar an\u00e1lisis de calidad e Inteligencia de Imagen en una sola pipeline."
                },
                integration: {
                    title: "PixInsight y AstroBin",
                    description: "Sincronizaci\u00f3n de galer\u00eda AstroBin con insignias de publicaci\u00f3n y env\u00edo de datos de adquisici\u00f3n. Exportaci\u00f3n a PixInsight AutoIntegrate con selecci\u00f3n de modo de combinaci\u00f3n."
                },
                celestial: {
                    title: "Atlas Celeste y Mapa Estelar",
                    description: "Atlas celeste interactivo con superposiciones FOV y posicionamiento de mosaicos, m\u00e1s un mapa estelar que muestra su cobertura de imagen en el cielo."
                },
                quality: {
                    title: "An\u00e1lisis de Calidad",
                    description: "Eval\u00faa tus capturas autom\u00e1ticamente y encuentra los mejores frames para apilados limpios y con gran detalle. AstroIndexer detecta nitidez, se\u00f1al, forma estelar, problemas de fondo y errores de captura habituales."
                },
                ml: {
                    title: "Inteligencia de Imagen",
                    description: "Descubre los patrones en tu astrofotograf\u00eda: qu\u00e9 noches, filtros, configuraciones y condiciones ofrecen realmente los mejores resultados - y d\u00f3nde hay problemas ocultos que frenan la calidad de tus im\u00e1genes."
                },
                aiinsights: {
                    title: "Insights de IA Local",
                    description: "Recibe recomendaciones claras y f\u00e1ciles de entender para la selecci\u00f3n de frames, el apilado y la optimizaci\u00f3n del equipo - de forma local en tu ordenador por defecto, con soporte opcional de OpenAI o Claude."
                },
                platesolver: {
                    title: "Plate Solver Integrado",
                    description: "El propio plate solver de AstroIndexer detecta el campo estelar, calcula la soluci\u00f3n WCS y guarda coeficientes de distorsi\u00f3n SIP nativos por frame \u2014 sin ASTAP ni astrometry.net externos que instalar. Tiempo mediano de resoluci\u00f3n un 18,6% m\u00e1s r\u00e1pido que ASTAP."
                },
                stacking: {
                    title: "Apilado y procesado",
                    description: "Selecciona los fotogramas según su calidad y cobertura por filtro. Apila y procesa en AstroIndexer o envía la selección a PixInsight AutoIntegrate."
                },
                detector: {
                    title: "Detector de Objetos",
                    description: "Anota cada objeto catalogado en un frame resuelto \u2014 galaxias, c\u00famulos y m\u00e1s \u2014 cruzado con LEDA, SDSS, MCG y 2MASX, con una tabla de hallazgos de aceptar / descartar."
                },
                loupe: {
                    title: "Lupa de Inspecci\u00f3n",
                    description: "Examina las estrellas a escala 1:1 en la galería. Mueve el cursor por la toma para ver el tamaño y la forma de las estrellas, los valores RGB y el histograma."
                },
                backfocus: {
                    title: "Gestor de Backfocus",
                    description: "Construye tu tren de imagen desde un inventario de fabricantes, m\u00edralo a escala y obt\u00e9n la combinaci\u00f3n exacta de espaciadores para alcanzar el backfocus requerido de cada sensor \u2014 con una banda de tolerancia por debajo / dentro / por encima."
                },
                mobile: {
                    title: "Apps Complementarias M\u00f3viles",
                    description: "Explora tu cat\u00e1logo, consulta las estad\u00edsticas de captura por objeto y el estado de Escaneo, QA y ML desde el campo o desde el sof\u00e1. Disponible para iOS y Android."
                }
            }
        },

        press: {
            title: "En la prensa",
            summary: "En su avance de AstroIndexer 1.0, Trey Abbe explica cómo el análisis de calidad e Imaging Intelligence te ayudan a elegir qué tomas de varias noches conviene apilar.",
            link: "Leer el artículo de ScopeTrader (en inglés)",
            date: "11 de diciembre de 2026"
        },

        releases: {
            cta: "Novedades de 1.0",
            highlights: "Lo más destacado de AstroIndexer 1.0",
            date: "31 de diciembre de 2026",
            subtitle: "Novedades de AstroIndexer desde las primeras betas hasta la versión estable.",
            stable: "Versión estable",
            intro: "AstroIndexer 1.0 es la primera versión estable para Windows, macOS y Linux.",
            gpu: "Puedes activar la aceleración por GPU (beta) con tarjetas NVIDIA y AMD compatibles en Windows y Linux. Está desactivada de forma predeterminada.",
            calibration: "AstroIndexer tiene en cuenta el recorte del sensor al buscar tomas de calibración. Puedes compartir conjuntos entre sesiones y reutilizar las tomas maestras con archivos FITS y XISF.",
            gallery: "Elige qué datos aparecen en las tarjetas de la galería y consulta cinco vistas de informes rediseñadas.",
            help: "Accede a las videolecciones desde la pantalla de bienvenida o la ayuda. El manual sin conexión ya está disponible en alemán y español. Puedes cambiar de idioma sin reiniciar.",
            improved: "Mejora",
            scan: "Puedes previsualizar archivos PSD y PSB y cancelar el análisis mientras AstroIndexer aún busca archivos.",
            update: "Antes de actualizar",
            library: "La versión 1.0 abre bibliotecas creadas con RC6 (27.8.0) o posterior. Las bibliotecas anteriores no se pueden actualizar.",
            scores: "Para comparar puntuaciones de calidad antiguas y actuales, vuelve a analizar juntas las tomas correspondientes.",
            build: "Compilación",
            builds: "Compilaciones",
            rc7Date: "12 de diciembre de 2026",
            rc7: "El piloto automático muestra el tamaño de la carpeta y el número de imágenes antes de empezar. Puedes explorar primero tu archivo con un simple escaneo o apilar solo la última noche. Elige qué datos aparecen en las tarjetas de la galería.",
            rc6Date: "28 de noviembre de 2026",
            rc6: "Revisa la receta de apilado y combina H-alfa con datos RGB o LRGB. El asistente comprueba las descargas y te ayuda a recuperar una actualización interrumpida. La tercera actualización añade una visita guiada de 14 pasos con capturas en español, inglés y alemán.",
            rc5Date: "22 de noviembre de 2026",
            rc5: "La nueva galería deja más espacio para tus imágenes. Consulta las tomas que respaldan un resultado del análisis de rendimiento y vuelve a la misma vista. Puedes apilar las tomas seleccionadas y procesar el resultado en AstroIndexer.",
            rc4Date: "7 de septiembre de 2026",
            rc4: "El análisis de calidad y el etiquetado automático son más rápidos. El planificador muestra la altura del objeto, la posición de la Luna y las horas de oscuridad junto al horario. Puedes alternar entre tomas aceptadas, rechazadas y pendientes de revisión.",
            rc3Date: "23 de agosto de 2026",
            rc3: "Importa datos de captura de los telescopios inteligentes DWARF y revisa las tomas marcadas por noche de observación.",
            rc2Date: "24 de julio de 2026",
            rc1Date: "28 de junio de 2026",
            newsletter: "Leer el boletín de RC1"
        },

        rc1: {
            platesolver: {
                title: "Un Plate Solver Integrado",
                description: "Se acabó depender de una herramienta externa. El propio plate solver de AstroIndexer detecta el campo estelar, calcula la solución WCS y guarda coeficientes de distorsión SIP nativos junto a tu frame. En el último benchmark con tomas en bruto registró un tiempo mediano de resolución un 18,6% menor que ASTAP.",
                points: [
                    "WCS nativo con un modelo de distorsión SIP completo, capturado por frame",
                    "Sin instalación externa de astrometry.net o ASTAP que configurar o mantener",
                    "Tiempo mediano de resolución un 18,6% menor que ASTAP en el último benchmark con tomas en bruto",
                    "Soluciones guardadas con tu biblioteca, listas para encuadre y mosaicos"
                ]
            },
            loupe: {
                title: "Examina Cualquier Frame con la Lupa de Inspección",
                description: "Desplaza la lupa por la toma para comparar las estrellas del centro y las esquinas. Consulta las mediciones y el histograma sin salir de la galería.",
                points: [
                    "FWHM, HFR, excentricidad y SNR en vivo mientras te mueves por el frame",
                    "Consulta las estimaciones de PSFSNR y PSFSW una junto a la otra",
                    "Lectura RGB por píxel e histograma RGB con conmutadores de log y percentil",
                    "Modos de inspección Ajustar, 1:1 y WCS para un triaje rápido"
                ]
            },
            stacking: {
                title: "Apila y procesa en AstroIndexer",
                description: "Utiliza la calidad medida y la cobertura por filtro para elegir qué fotogramas incluir. Revisa la selección y apila y procesa en AstroIndexer, o envía los fotogramas seleccionados a PixInsight AutoIntegrate.",
                points: [
                    "Selección de frames guiada por QA en Excelente / Bueno / Aceptable / Descartado, equilibrada por filtro",
                    "Apilado automático en PixInsight vía AutoIntegrate, con detección de herramientas RC Astro (BlurX / StarX / NoiseX)",
                    "Apilado y procesado integrados con AstroIndexer Processing Suite",
                    "Secuencias listas para OSC, banda ancha (LRGB / RGB) y banda estrecha (SHO / HOO)",
                    "Presets para cada objetivo: Default Stack, Deep Stack, Sharp Focus"
                ]
            },
            detector: {
                title: "Ve Cada Objeto del Frame",
                description: "Apunta el Detector de Objetos a cualquier frame resuelto y anotará cada objeto catalogado que encuentre — galaxias, cúmulos y más — cruzado con LEDA, SDSS, MCG y 2MASX, con una tabla de hallazgos de aceptar / descartar y miniaturas por objeto.",
                points: [
                    "Detección asistida por catálogo contra LEDA, SDSS, MCG, 2MASX, NVSS y más",
                    "Cada hallazgo anotado en el frame y listado con clase, catálogo y posición",
                    "Usa tu solución WCS para una identificación precisa",
                    "Acepta o descarta detecciones y luego exporta los hallazgos"
                ]
            },
            overlay: {
                title: "Exporta Imágenes Listas para Compartir con Superposiciones",
                description: "Convierte tus resultados procesados en imágenes listas para publicar. Image Overlay Export coloca datos de adquisición, información del objeto, un minimapa y tu propia marca directamente sobre cada frame, y luego exporta por lotes toda tu biblioteca al tamaño que elijas.",
                points: [
                    "Superposiciones de adquisición, objeto, minimapa y marca",
                    "Exportación por lotes de toda tu biblioteca al ancho elegido",
                    "Preset de firma para un aspecto coherente y con tu marca",
                    "Ordenadas por mejor puntuación, listas para compartir"
                ]
            },
            backfocus: {
                title: "Ajusta tu Tren de Imagen Antes de Salir",
                description: "El Gestor de Backfocus ha madurado. Construye tu tren desde un inventario de fabricantes, míralo a escala y obtén la combinación exacta de espaciadores para alcanzar el backfocus requerido de cada sensor — con una banda por debajo / dentro / por encima para saber al instante cuándo estás en tolerancia.",
                points: [
                    "Diagrama del tren de imagen a escala, de la óptica al plano del sensor",
                    "Compensación del vidrio del filtro incorporada en el cálculo de distancias",
                    "Solucionador de espaciadores que nombra la combinación para alcanzar el backfocus objetivo",
                    "Exporta una lista de comprobación para llevar al telescopio"
                ]
            },
            mobile: {
                title: "Tu Biblioteca en tu Bolsillo",
                description: "AstroIndexer ya tiene apps complementarias para iOS y Android. Explora tu catálogo, consulta las estadísticas de captura por objeto y el estado de Escaneo, QA y ML de cualquier objetivo — desde el campo o desde el sofá.",
                points: [
                    "Resumen de captura por objeto: exposición total, frames, equipo y rango de fechas",
                    "Estado de la pipeline Escaneo / Equipo / QA / ML / Imagen de un vistazo",
                    "Vistas previas de objetos sincronizadas desde tu biblioteca indexada"
                ],
                ios: "iOS — ya disponible en la App Store",
                android: "Android — disponible en Google Play"
            }
        },

        // Details Section (feature showcases)
        details: {
            title: "Vea AstroIndexer en Acción",
            subtitle: "Herramientas potentes diseñadas para astrofotógrafos serios",
            gallery: {
                title: "Galería y Explorador de Archivos",
                description: "Navega desde un catálogo hasta una toma concreta. Filtra los resultados por equipo o por noche de captura.",
                points: [
                    "Recorre las miniaturas de bibliotecas grandes",
                    "Filtros inteligentes con categorías jerárquicas",
                    "Insignias de publicación AstroBin en tarjetas de objetivos",
                    "Insignias de calidad, calibración y filtro de un vistazo"
                ]
            },
            index: {
                title: "Índice y Vista General",
                description: "Su centro de control para todos los datos de imagen. Estadísticas de colección, rendimiento de equipos, sesiones recientes y estado de sincronización AstroBin de un vistazo.",
                points: [
                    "Estadísticas completas con recuentos de objetivos",
                    "Resumen de rendimiento de equipos por configuración",
                    "Estado de publicación AstroBin para cada objetivo",
                    "Acceso rápido a sesiones de escaneo recientes"
                ]
            },
            autopilot: {
                title: "Configuración Autopilot con Un Clic",
                description: "Apunte AstroIndexer a su carpeta de imágenes y deje que Autopilot se encargue de todo: escaneo, detección de equipos, etiquetado, creación de sets de calibración, configuración de ganancia/offset, análisis de calidad e Inteligencia de Imagen -- todo en un pipeline automatizado.",
                points: [
                    "Escanea e indexa todos los archivos FITS/XISF automáticamente",
                    "Auto-detección de equipos, creación de sets de calibración, configuración de ganancia/offset",
                    "Análisis de Calidad opcional (FWHM, HFR, detección de estrellas) en la misma ejecución",
                    "Inteligencia de Imagen opcional (descubrimiento de patrones, recomendaciones de apilado)",
                    "Auto-apilado PixInsight opcional vía AutoIntegrate"
                ]
            },
            quality: {
                title: "Análisis de calidad",
                description: "Compara las tomas antes de apilarlas. Comprueba el tamaño y la forma de las estrellas y la intensidad de la señal. Revisa las tomas marcadas por posibles nubes o problemas de enfoque.",
                points: [
                    "Compara la FWHM, el HFR y la excentricidad entre tomas",
                    "Consulta las puntuaciones de calidad junto con los avisos",
                    "Analiza varias tomas en una sola operación",
                    "Mapas de calor del sensor mostrando FWHM, SNR y aberraciones"
                ]
            },
            equipment: {
                title: "Gestor de Equipos",
                description: "Auto-detección de telescopios, cámaras y filtros desde sus cabeceras FITS. Reconocimiento automático de filtros, detección de ganancia/offset, curvas QE, biblioteca de calibración vinculada a objetivos y configuración del sitio de observación.",
                points: [
                    "Reconocimiento automático de filtros (banda ancha, banda estrecha, especial) y detección de ganancia/offset desde cabeceras FITS",
                    "Curvas QE para IMX183, IMX294, IMX455, IMX585 y 5 sensores más con auto-importación",
                    "Biblioteca de calibración: sets auto-creados con coincidencia de temperatura/ganancia, vinculados a objetivos de imagen",
                    "Configuración de ubicación con clase Bortle (1-9), cálculo SQM y sincronización de equipos AstroBin",
                    "Soporte para telescopios inteligentes SeeStar S50, S30 y S30 Pro"
                ]
            },
            planner: {
                title: "Planificador de sesiones",
                description: "Recomienda objetivos adecuados según las capacidades de su equipo, ubicación de observación, época del año y condiciones del cielo. Pipeline de 5 estados con puntuación Smart Plan.",
                points: [
                    "Puntuación de idoneidad por equipo: coincidencia de objetivos con distancia focal, sensor y campo de visión",
                    "Consciente de ubicación y temporada: altitud, ventanas de visibilidad y cálculo del mejor mes",
                    "Análisis de impacto lunar con umbrales de zona segura por filtro",
                    "Recomendaciones de exposición basadas en QE por filtro",
                    "Exportación NINA XML y Telescopius CSV"
                ]
            },
            skyatlas: {
                title: "Atlas Celeste",
                description: "Atlas celeste interactivo con superposiciones de campo de visión que muestran exactamente lo que captura su equipo. Planifique paneles de mosaico, verifique el encuadre y descubra nuevos objetivos.",
                points: [
                    "Superposición FOV ajustada a su equipo exacto",
                    "Posicionamiento y planificación de paneles de mosaico",
                    "Integración de plate solving",
                    "Búsqueda de objetivos con referencia cruzada de catálogos"
                ]
            },
            celestial: {
                title: "Mapa Celeste Interactivo",
                description: "Visualice toda su colección de imágenes en un mapa celeste interactivo. Vea las brechas de cobertura, planifique futuras sesiones y explore su viaje en astrofotografía.",
                points: [
                    "Visualización 3D del cielo interactiva",
                    "Superposición de mapa de calor de cobertura",
                    "Seguimiento y planificación de objetos",
                    "Actualizaciones de posición en tiempo real"
                ]
            },
            astrobin: {
                title: "Integración AstroBin",
                description: "Sincronice su galería AstroBin con coincidencia automática de ID de catálogo. Vea qué objetivos ha publicado, envíe datos de adquisición y muestre insignias de publicación en su galería local.",
                points: [
                    "Sincronización de galería con un clic y auto-coincidencia",
                    "Insignias de publicación en miniaturas de galería",
                    "Envío de recuentos de sub-frames y datos de filtros a AstroBin",
                    "Navegación offline con datos en caché",
                    "Equipment Presets — sincronice configuraciones de telescopio, cámara, montura, filtros y accesorios desde su perfil AstroBin"
                ]
            },
            stacking: {
                title: "Asesor de Apilado",
                description: "Compara la calidad y el número de tomas de cada filtro. Antes de exportar a AutoIntegrate, revisa la paleta de colores recomendada para tus filtros y el objeto elegido.",
                points: [
                    "Selección inteligente de paleta: SHO, HOO, LRGB, Dynamic SHO y más",
                    "Niveles de calidad: Excelente, Bueno, Pobre con balance por filtro",
                    "Flujo de recombinación de estrellas StarXTerminator + RGB banda ancha",
                    "Exportación con un clic a PixInsight AutoIntegrate JSON"
                ]
            },
            catalogue: {
                title: "Seguimiento de Catálogos",
                description: "Siga su progreso a través de 26+ catálogos astronómicos incluyendo Messier (110), NGC (7.840), IC (5.386), Caldwell, Sharpless y más con cuadrículas visuales codificadas por color.",
                points: [
                    "Verde = procesado, amarillo = solo datos brutos, gris = no capturado",
                    "Resolución de alias entre catálogos (M42 = NGC 1976)",
                    "Menú contextual: vista previa, abrir en galería, consulta SIMBAD",
                    "Porcentaje de completitud por catálogo"
                ]
            }
        },

        // Imaging Intelligence Section
        ml: {
            title: "Inteligencia de Imagen",
            subtitle: "¿Qué tienen en común tus mejores noches de captura?",
            dashboard: {
                title: "Panel de Inteligencia de Imagen",
                description: "Compara sesiones para ver cómo influyen la luz de la Luna, la temperatura y el equipo en tus imágenes. Revisa las mediciones de cada resultado antes de cambiar la configuración.",
                points: [
                    "Identifica patrones recurrentes en tu historial de capturas",
                    "Insights con puntuación de confianza y acciones específicas",
                    "Resúmenes generados por IA vía GPT-4o o Claude"
                ]
            },
            heatmap: {
                title: "Mapa de Calor del Sensor",
                description: "Mapas de calidad espacial del sensor revelan tilt, coma, astigmatismo y patrones de viñeteo invisibles en vistas de métrica única.",
                points: [
                    "Mapas de FWHM, SNR y densidad de estrellas del campo",
                    "Detección de aberraciones: coma, astigmatismo, curvatura de campo",
                    "Análisis de píxeles muertos y viñeteo"
                ]
            },
            exposure: {
                title: "Análisis de Exposición y SNR",
                description: "Recomendaciones de exposición basadas en QE usando la eficiencia cuántica real de su sensor a cada longitud de onda del filtro. Basado en datos, no en reglas empíricas.",
                points: [
                    "Cálculos señal-ruido basados en QE",
                    "Optimización de exposición por filtro",
                    "Planificación de tiempo de integración por objetivo"
                ]
            },
            patterns: {
                title: "Patrones Ambientales y Ópticos",
                description: "Descubre bimodalidad del seeing, impacto de cobertura nubosa, tendencias de gradiente del cielo, firmas de curvatura de campo, tilt del sensor y degradación óptica en el tiempo.",
                points: [
                    "Detección de seeing bimodal y umbrales",
                    "Análisis de impacto lunar: banda ancha vs banda estrecha",
                    "Tendencia de calidad óptica entre sesiones"
                ]
            },
            session: {
                title: "Análisis de Sesiones y Equipos",
                description: "Compare la calidad sesión por sesión, rastree el rendimiento del equipo en el tiempo e identifique sus mejores horas de imagen y configuraciones de equipo.",
                points: [
                    "Identificación de horas óptimas de imagen",
                    "Seguimiento de degradación de equipos",
                    "Análisis de calidad entre semana vs fin de semana"
                ]
            },
            insights: {
                title: "Insights Generados por IA",
                description: "Consulta resúmenes claros de tus patrones de captura y sugerencias para revisar el equipo y los ajustes. Genera el análisis de forma local o usa un proveedor opcional. El ejemplo muestra las mediciones de WR 134 en las que se basa el análisis.",
                points: [
                    "Recomendaciones de mejora personalizadas",
                    "Consejos de optimización específicos por equipo",
                    "Orientación sobre estrategia de filtros y objetivos"
                ]
            }
        },

        // Download Section
        download: {
            title: "Descargar AstroIndexer",
            subtitle: "Prueba gratuita, disponible para todas las plataformas",
            windows: {
                detail: "Instalador (.exe) \u00b7 Windows 10+"
            },
            macos: {
                detail: "Apple silicon (.pkg) \u00b7 macOS 26+"
            },
            linux: {
                detail: "Archivo (.tar.gz) \u00b7 Ubuntu 22.04+"
            },
            note: "Solicita una licencia gratuita para probar AstroIndexer durante 14 días con hasta 10 objetos. Recibirás el archivo de licencia por correo electrónico."
        },

        // Imaging Insights (merged proof block)
        insights: {
            title: "Tus Datos Cuentan una Historia",
            subtitle: "M\u00e9tricas reales del conjunto de datos de un astr\u00f3foto \u2014 extra\u00eddas autom\u00e1ticamente de cabeceras FITS y an\u00e1lisis de calidad.",
            cards: {
                frames: {
                    value: "1.909",
                    label: "Frames Indexados",
                    detail: "Cada frame contribuye a un perfil de rendimiento m\u00e1s profundo."
                },
                sessions: {
                    value: "62",
                    label: "Noches de Imagen",
                    detail: "Cada sesi\u00f3n a\u00f1ade contexto a tus resultados a largo plazo."
                },
                seeing: {
                    value: '1,9"',
                    label: "Mejor Seeing",
                    detail: "Rastreado autom\u00e1ticamente a lo largo de tu historial de imagen."
                },
                fwhm: {
                    value: '2,7"',
                    label: "FWHM Promedio",
                    detail: "Medido mediante ajuste Moffat PSF en todos los frames analizados."
                },
                setup: {
                    value: "APO 94mm + QHY268M",
                    label: "Setup M\u00e1s Productivo",
                    detail: "Clasificado por horas de imagen ponderadas por calidad."
                },
                months: {
                    value: "May, Jun, Sep",
                    label: "Mejores Meses de Imagen",
                    detail: "Basado en tus puntuaciones hist\u00f3ricas de calidad."
                }
            },
            caption: "Tus insights se generan a partir de tus propias sesiones. Sin entrada manual de datos."
        },

        problem: {
            lead: "Thousands of frames. Dozens of imaging sessions. Years of data.",
            question: "\u00bfPero qu\u00e9 noches produjeron los mejores resultados? \u00bfQu\u00e9 configuraci\u00f3n funciona mejor? \u00bfQu\u00e9 filtros entregan la mayor calidad de datos?"
        },
        realdata: {
            title: "An\u00e1lisis de un conjunto de datos real",
            subtitle: "Conjunto de datos analizado con AstroIndexer",
            frames: { label: "Frames indexados" },
            nights: { label: "Noches de imagen" },
            seeing: { label: "Mejor Seeing" },
            fwhm: { label: "FWHM promedio" },
            setup: { value: "APO 94mm + QHY268M", label: "Setup m\u00e1s productivo" },
            months: { value: "May, Jun, Sep", label: "Mejores meses de imagen" },
            caption: "Todas las m\u00e9tricas extra\u00eddas autom\u00e1ticamente de cabeceras FITS y an\u00e1lisis de calidad. Sin entrada manual de datos."
        },
        equipperf: {
            title: "Compara tus configuraciones a lo largo de a\u00f1os de datos",
            subtitle: "AstroIndexer analiza miles de frames a trav\u00e9s de m\u00faltiples sesiones y combinaciones de equipo, para que puedas comparar el rendimiento en todo tu conjunto de datos en lugar de juzgar una noche a la vez.",
            comparison: {
                label: "Comparaci\u00f3n de rendimiento de equipo",
                desc: "Compara FWHM, SNR, recuento de estrellas y tendencias de calidad entre configuraciones. Consulta también el efecto de la Luna en la línea de tiempo."
            },
            baseline: {
                label: "Comparaci\u00f3n de m\u00e9tricas base",
                desc: "L\u00edneas base estad\u00edsticas y rangos de variaci\u00f3n para cada combinaci\u00f3n de telescopio y c\u00e1mara para entender qu\u00e9 funciona mejor de forma consistente."
            },
            callout: {
                title: "Mejor combinaci\u00f3n de rendimiento",
                desc: "AstroIndexer identifica autom\u00e1ticamente tu combinaci\u00f3n m\u00e1s fuerte de telescopio, c\u00e1mara y filtro bas\u00e1ndose en an\u00e1lisis ponderado por calidad en todas las sesiones."
            }
        },
        audience: {
            title: "\u00bfPara qui\u00e9n est\u00e1 hecho AstroIndexer?",
            labels: [
                "Astrof\u00f3t\u00f3grafos",
                "Usuarios de flujos de captura",
                "Imagers enfocados en procesado",
                "Propietarios de observatorios"
            ],
            items: [
                "Gestionando miles de frames a lo largo de a\u00f1os de imagen.",
                "Usando NINA, Voyager o APT y necesitando inteligencia de datos real.",
                "Usando PixInsight o AstroPixelProcessor y buscando insights de calidad por frame.",
                "Rastreando rendimiento de equipo en observatorios dom\u00e9sticos o remotos a lo largo del tiempo."
            ]
        },
        ecosystem: {
            title: "Funciona con tu flujo de trabajo actual",
            subtitle: "AstroIndexer complementa las herramientas que ya usas",
            capture: { label: "Captura", tools: "NINA \u00b7 Voyager \u00b7 APT" },
            process: { label: "Procesamiento", tools: "PixInsight · APP" },
            intelligence: { label: "Inteligencia de datos" }
        },
        why: {
            title: "Por qu\u00e9 existe AstroIndexer",
            text1: "Los astrof\u00f3tografos acumulan miles de frames a lo largo de a\u00f1os. Pero responder preguntas simples es sorprendentemente dif\u00edcil:",
            questions: [
                "\u00bfQu\u00e9 noches tuvieron el mejor seeing?",
                "\u00bfQu\u00e9 combinaci\u00f3n de telescopio y c\u00e1mara rinde mejor?",
                "\u00bfQu\u00e9 filtros producen los datos de mayor calidad?",
                "\u00bfC\u00f3mo ha mejorado mi imagen con el tiempo?"
            ],
            text2: "AstroIndexer analiza todo tu historial de imagen para revelar esas respuestas autom\u00e1ticamente.",
            builder: "Creado por un astrof\u00f3tografo que quer\u00eda conocimiento real de a\u00f1os de datos de imagen \u2014 no m\u00e1s carpetas, hojas de c\u00e1lculo y conjeturas."
        },
        trust: {
            title: "Privacidad y propiedad garantizadas",
            items: [
                "Compra \u00fanica \u2014 sin suscripci\u00f3n",
                "Funciona localmente en tu ordenador",
                "Sin subida a la nube \u2014 tus datos permanecen privados",
                "Sin internet necesario \u2014 funciona en sitios remotos oscuros",
                "Desarrollo continuo \u2014 nuevas funciones regularmente",
                "El feedback de la comunidad define la hoja de ruta"
            ]
        },
        workflow: {
            title: "De carpetas a insights en 5 pasos",
            steps: [
                "Apunta AstroIndexer a tus carpetas de imagen",
                "Autopilot escanea e indexa todos los frames",
                "El an\u00e1lisis de calidad puntua cada imagen",
                "La Inteligencia de Imagen descubre patrones ocultos",
                "Los insights revelan tus mejores configuraciones y condiciones"
            ]
        },


        // Pricing Section
        pricing: {
            title: "Precios",
            subtitle: "Prueba AstroIndexer gratis durante 14 días o compra Professional. La edición Standard está prevista, pero aún no está a la venta.",
            total: "Paddle muestra el importe final con los impuestos aplicables antes del pago.",
            trial: {
                desktop: "Solicita una prueba gratuita de la aplicación de escritorio durante 14 días para hasta 10 objetos",
                title: "Prueba Gratuita",
                price: "Gratis",
                duration: "14 días desde la emisión",
                features: [
                    "Archivo de licencia por correo electrónico",
                    "Hasta 10 objetos astronómicos",
                    "Imágenes ilimitadas de esos objetos",
                    "Análisis de calidad e Inteligencia de Imagen",
                    "Vídeo de primeros pasos",
                    "Sin cuenta ni tarjeta de crédito"
                ],
                cta: "Solicitar prueba gratuita"
            },
            personal: {
                title: "Standard",
                price: "49\u00a0€",
                duration: "precio previsto en un solo pago",
                features: [
                    "Im\u00e1genes ilimitadas",
                    "Todas las funciones principales",
                    "Base de datos de equipos",
                    "Estad\u00edsticas y planificaci\u00f3n",
                    "Hasta 3 dispositivos de un mismo usuario"
                ],
                cta: "Aún no disponible"
            },
            professional: {
                title: "Professional",
                price: "89\u00a0€",
                duration: "pago \u00fanico",
                badge: "Ya disponible",
                features: [
                    "Objetos e imágenes ilimitados",
                    "Todas las funciones principales",
                    "An\u00e1lisis de calidad avanzado",
                    "Inteligencia de Imagen",
                    "Perfiles de equipo personalizados",
                    "Hasta 3 dispositivos de un mismo usuario",
                    "Todas las videolecciones"
                ],
                cta: "Comprar Ahora"
            }
        },

        // Footer
        footer: {
            product: {
                title: "Producto",
                links: {
                    features: "Funciones",
                    pricing: "Precios",
                    changelog: "Historial de Cambios",
                    roadmap: "Hoja de Ruta"
                }
            },
            support: {
                title: "Soporte",
                links: {
                    documentation: "Documentación",
                    guides: "Guías de Usuario",
                    faq: "FAQ",
                    contact: "Contacto"
                }
            },
            company: {
                title: "Empresa",
                links: {
                    about: "Acerca de",
                    blog: "Blog",
                    privacy: "Pol\u00edtica de Privacidad",
                    terms: "T\u00e9rminos de Servicio"
                }
            },
            legal: {
                title: "Legal",
                links: {
                    impressum: "Aviso Legal",
                    privacy: "Pol\u00edtica de Privacidad",
                    terms: "T\u00e9rminos y Condiciones",
                    eula: "Acuerdo de Licencia (EULA)",
                    withdrawal: "Derecho de Desistimiento"
                }
            },
            copyright: "\u00a9 2025 AstroIndexer. Todos los derechos reservados."
        }
    }
};

// Language detection and management
class LanguageManager {
    constructor() {
        this.currentLang = 'en';
        this.supportedLanguages = ['en', 'de', 'es'];
        this.init();
    }

    init() {
        // Detect language from multiple sources
        this.detectLanguage();

        // Apply translations
        this.applyTranslations();

        // Set up language switcher
        this.setupLanguageSwitcher();

        // Save preference
        this.saveLanguagePreference();
    }

    detectLanguage() {
        // 1. An explicit language in a shared link wins over a previous visit.
        const urlParams = new URLSearchParams(window.location.search);
        const urlLang = urlParams.get('lang');
        if (urlLang && this.supportedLanguages.includes(urlLang)) {
            this.currentLang = urlLang;
            return;
        }

        // 2. Use the saved preference for unlocalized links.
        const savedLang = localStorage.getItem('astroindexer_language');
        if (savedLang && this.supportedLanguages.includes(savedLang)) {
            this.currentLang = savedLang;
            return;
        }

        // 3. Detect from browser language
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.substring(0, 2).toLowerCase();

        if (this.supportedLanguages.includes(langCode)) {
            this.currentLang = langCode;
        } else {
            // 4. Try to detect from browser languages array
            const languages = navigator.languages;
            for (let lang of languages) {
                const code = lang.substring(0, 2).toLowerCase();
                if (this.supportedLanguages.includes(code)) {
                    this.currentLang = code;
                    break;
                }
            }
        }

        // 5. Detect from timezone (fallback for country detection)
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (timezone) {
            // German-speaking countries timezones
            const germanTimezones = [
                'Europe/Berlin', 'Europe/Vienna', 'Europe/Zurich',
                'Europe/Luxembourg', 'Europe/Brussels'
            ];

            if (germanTimezones.includes(timezone)) {
                this.currentLang = 'de';
            }

            // Spanish-speaking countries timezones
            const spanishTimezones = [
                'Europe/Madrid', 'Atlantic/Canary',
                'America/Mexico_City', 'America/Bogota',
                'America/Buenos_Aires', 'America/Santiago',
                'America/Lima'
            ];
            if (spanishTimezones.includes(timezone)) {
                this.currentLang = 'es';
            }
        }
    }

    applyTranslations() {
        const t = translations[this.currentLang];

        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getNestedProperty(t, key);

            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Toggle language content blocks (used on legal pages)
        const langBlocks = document.querySelectorAll('[data-lang-content]');
        if (langBlocks.length > 0) {
            langBlocks.forEach(block => {
                const blockLang = block.getAttribute('data-lang-content');
                block.style.display = blockLang === this.currentLang ? '' : 'none';
            });
            // If no block matches current lang, show English as fallback
            const visible = document.querySelector('[data-lang-content="' + this.currentLang + '"]');
            if (!visible) {
                document.querySelectorAll('[data-lang-content="en"]').forEach(b => b.style.display = '');
            }
        }

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;

        // Update meta tags
        this.updateMetaTags();
    }

    getNestedProperty(obj, path) {
        return path.split('.').reduce((current, key) => current?.[key], obj);
    }

    setupLanguageSwitcher() {
        // Creates the switcher that actually renders, inside <nav>. It sets
        // id="language-switcher" on itself, so this guard is what stops it
        // being built twice.
        //
        // Note: every page ALSO ships a hand-written .language-switcher as a
        // direct child of <body>. That copy is intentionally hidden by
        // `body > .language-switcher { display: none }` in css/style.css —
        // do not "fix" this by pointing the guard at the class, or the visible
        // switcher stops being generated and disappears entirely.
        if (!document.getElementById('language-switcher')) {
            this.createLanguageSwitcher();
        }

        // Add click handlers
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = option.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
        });

        this.updateLanguageDisplay();
    }

    // Keeps both switcher shapes in sync: the generated one uses .current-lang,
    // the hidden markup one uses #currentLang plus a #currentFlag emoji.
    updateLanguageDisplay() {
        const flags = { en: '🇬🇧', de: '🇩🇪', es: '🇪🇸' };
        const code = this.currentLang.toUpperCase();

        document.querySelectorAll('.current-lang').forEach(el => {
            el.textContent = code;
        });
        const langCode = document.getElementById('currentLang');
        if (langCode) langCode.textContent = code;
        const flag = document.getElementById('currentFlag');
        if (flag && flags[this.currentLang]) flag.textContent = flags[this.currentLang];
    }

    createLanguageSwitcher() {
        const switcher = document.createElement('div');
        switcher.id = 'language-switcher';
        switcher.className = 'language-switcher';
        switcher.innerHTML = `
            <button class="language-toggle">
                <span class="current-lang">${this.currentLang.toUpperCase()}</span>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="2"/>
                </svg>
            </button>
            <div class="language-dropdown">
                <a href="#" class="language-option" data-lang="en">
                    <span class="flag">🇬🇧</span> English
                </a>
                <a href="#" class="language-option" data-lang="de">
                    <span class="flag">🇩🇪</span> Deutsch
                </a>
                <a href="#" class="language-option" data-lang="es">
                    <span class="flag">🇪🇸</span> Español
                </a>
            </div>
        `;

        // Mount INSIDE the navbar's flex container so the browser lays the
        // switcher out alongside the menu. It used to be appended to <nav> and
        // positioned fixed to the viewport, with .nav-menu reserving a guessed
        // 60px for it — which only ever fitted English. Longer German and
        // Spanish labels pushed the Download button under the floating chip.
        const host = document.querySelector('.navbar .container')
                  || document.querySelector('nav')
                  || document.querySelector('header');
        if (host) {
            host.appendChild(switcher);
        }

        // Toggle dropdown
        switcher.querySelector('.language-toggle').addEventListener('click', () => {
            switcher.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!switcher.contains(e.target)) {
                switcher.classList.remove('active');
            }
        });
    }

    switchLanguage(lang) {
        if (this.supportedLanguages.includes(lang)) {
            this.currentLang = lang;
            this.applyTranslations();
            this.saveLanguagePreference();

            // Update URL without reload
            const url = new URL(window.location);
            url.searchParams.set('lang', lang);
            window.history.pushState({}, '', url);

            // Update current language display (handles both switcher shapes)
            this.updateLanguageDisplay();

            // Close dropdown. Matched on class, not id — the markup switcher
            // has no id, so the old id lookup never found anything to close.
            document.querySelectorAll('.language-switcher').forEach(el => {
                el.classList.remove('active');
            });
        }
    }

    saveLanguagePreference() {
        localStorage.setItem('astroindexer_language', this.currentLang);
    }

    updateMetaTags() {
        // Update meta description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            const descriptions = {
                en: 'AstroIndexer - Professional astrophotography data management and analysis software',
                de: 'AstroIndexer - Professionelle Software zur Verwaltung und Analyse von Astrofotografie-Daten',
                es: 'AstroIndexer - Software profesional de gestión y análisis de datos de astrofotografía'
            };
            metaDesc.content = descriptions[this.currentLang] || descriptions.en;
        }

        // Update Open Graph tags
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) {
            ogDesc.content = metaDesc?.content;
        }
    }

    // Get current translation
    t(key) {
        return this.getNestedProperty(translations[this.currentLang], key);
    }
}

// Initialize language manager when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.languageManager = new LanguageManager();
    });
} else {
    window.languageManager = new LanguageManager();
}

// Export for use in other scripts
window.translations = translations;
window.LanguageManager = LanguageManager;