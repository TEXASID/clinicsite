const { createApp, ref, toRefs, watch } = Vue;

createApp({
    setup() {
        const currentPage = ref('home');
        const isLoggedIn = ref(false);
        const loginError = ref('');
        const loginSuccess = ref('');

        const loginForm = ref({
            username: '',
            password: ''
        });

       
        const settings = ref({
            clinic: {
                name: 'Clinic Queue Management',
                phone: '+250 788 123 456',
                email: 'jeanbaptistenduwimana231@gmail.com',
                address: 'Kigali, Rwanda'
            },
            system: {
                language: 'en',
                theme: 'default',
                autoRefresh: true,
                refreshInterval: 30,
                notifications: true,
                soundAlerts: false
            },
            queue: {
                maxQueueSize: 50,
                defaultPriority: 'normal',
                autoAssignNumbers: true,
                startNumber: 101,
                waitTimeAlert: 15
            },
            doctors: {
                maxAppointments: 20,
                consultationDuration: 15,
                breakDuration: 10,
                workingHours: '09:00-17:00'
            }
        });

        const settingsMessage = ref('');

        const loadSettings = () => {
            const savedSettings = localStorage.getItem('clinicSettings');
            if (savedSettings) {
                settings.value = JSON.parse(savedSettings);
            }
        };

        const saveSettings = () => {
            localStorage.setItem('clinicSettings', JSON.stringify(settings.value));
            settingsMessage.value = 'Settings saved successfully!';
            setTimeout(() => {
                settingsMessage.value = '';
            }, 3000);
        };

        const resetSettings = () => {
            if (confirm('Are you sure you want to reset all settings to default?')) {
                settings.value = {
                    clinic: {
                        name: 'Clinic Queue Management',
                        phone: '+250 788 123 456',
                        email: 'jeanbaptistenduwimana231@gmail.com',
                        address: 'Kigali, Rwanda'
                    },
                    system: {
                        language: 'en',
                        theme: 'default',
                        autoRefresh: true,
                        refreshInterval: 30,
                        notifications: true,
                        soundAlerts: false
                    },
                    queue: {
                        maxQueueSize: 50,
                        defaultPriority: 'normal',
                        autoAssignNumbers: true,
                        startNumber: 101,
                        waitTimeAlert: 15
                    },
                    doctors: {
                        maxAppointments: 20,
                        consultationDuration: 15,
                        breakDuration: 10,
                        workingHours: '09:00-17:00'
                    }
                };
                saveSettings();
            }
        };

        const applyTheme = (theme) => {
            document.body.className = '';
            if (theme !== 'default') {
                document.body.classList.add(`theme-${theme}`);
            }
        };

        // Watch for theme changes
        watch(() => settings.value.system.theme, (newTheme) => {
            applyTheme(newTheme);
        });

        loadSettings();
        applyTheme(settings.value.system.theme);

        
        const stats = ref({
            totalPatients: 156,
            averageWaitTime: 18,
            activeDoctors: 8,
            servedToday: 45
        });

        const doctorStats = ref({
            appointments: 12,
            completed: 8
        });

        const adminStats = ref({
            totalPatients: 156,
            activeDoctors: 8,
            departments: 5,
            revenue: 4850
        });

      
        const patient = ref({
            name: '',
            phone: '',
            department: '',
            priority: 'normal',
            reason: ''
        });

        const queue = ref([
            { id: 1, queueNumber: 101, name: 'mr money', department: 'General Medicine', priority: 'normal', waitTime: 15 },
            { id: 2, queueNumber: 102, name: 'lover', department: 'Pediatrics', priority: 'urgent', waitTime: 10 },
            { id: 3, queueNumber: 103, name: 'Michael Brown', department: 'Cardiology', priority: 'normal', waitTime: 5 }
        ]);

        const currentSession = ref({
            patient: queue.value[0],
            startTime: '10:30 AM'
        });

        const login = () => {
            loginError.value = '';
            loginSuccess.value = '';

            // Simple authentication (in real app, this would be server-side)
            if (loginForm.value.username === 'mr money' && loginForm.value.password === 'iranzi') {
                isLoggedIn.value = true;
                loginSuccess.value = 'Login successful! Redirecting to admin panel...';
                setTimeout(() => {
                    currentPage.value = 'admin';
                    loginSuccess.value = '';
                }, 1500);
            } else {
                loginError.value = 'Invalid username or password';
            }
        };

        const logout = () => {
            isLoggedIn.value = false;
            currentPage.value = 'home';
            loginForm.value = {
                username: '',
                password: ''
            };
        };

        const checkAdminAccess = () => {
            if (!isLoggedIn.value) {
                currentPage.value = 'login';
                return false;
            }
            return true;
        };

        const registerPatient = () => {
            if (patient.value.name && patient.value.phone && patient.value.department) {
                const newPatient = {
                    id: queue.value.length + 1,
                    queueNumber: 100 + queue.value.length + 1,
                    name: patient.value.name,
                    phone: patient.value.phone,
                    department: patient.value.department,
                    priority: patient.value.priority,
                    reason: patient.value.reason,
                    waitTime: Math.floor(Math.random() * 30) + 5
                };
                
                queue.value.push(newPatient);
                stats.value.totalPatients++;
                
                alert(`Patient ${patient.value.name} registered successfully! Queue number: #${newPatient.queueNumber}`);
                
                patient.value = {
                    name: '',
                    phone: '',
                    department: '',
                    priority: 'normal',
                    reason: ''
                };
                
                currentPage.value = 'queue';
            } else {
                alert('Please fill in all required fields');
            }
        };

        const serveNext = () => {
            if (queue.value.length > 0) {
                const served = queue.value.shift();
                alert(`Now serving: ${served.name} (Queue #${served.queueNumber})`);
                stats.value.servedToday++;
            } else {
                alert('No patients in queue!');
            }
        };

        const startSession = () => {
            if (queue.value.length > 0) {
                currentSession.value.patient = queue.value[0];
                currentSession.value.startTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                doctorStats.value.completed++;
                alert('Session started!');
            } else {
                alert('No patients in queue to start session with!');
            }
        };

        const endSession = () => {
            if (currentSession.value.patient) {
                alert(`Session completed for ${currentSession.value.patient.name}`);
                currentSession.value.patient = null;
            } else {
                alert('No active session to end!');
            }
        };

        const addDoctor = () => alert('Add Doctor functionality - would open doctor management modal');
        const manageDepartments = () => alert('Manage Departments functionality - would open department management modal');
        const viewReports = () => alert('View Reports functionality - would open reports dashboard');
        const systemSettings = () => alert('System Settings functionality - would open settings panel');

        return {
            currentPage,
            isLoggedIn,
            loginError,
            loginSuccess,
            loginForm,
            settings,
            settingsMessage,
            stats,
            doctorStats,
            adminStats,
            patient,
            queue,
            currentSession,
            login,
            logout,
            checkAdminAccess,
            saveSettings,
            resetSettings,
            loadSettings,
            registerPatient,
            serveNext,
            startSession,
            endSession,
            addDoctor,
            manageDepartments,
            viewReports,
            systemSettings
        };
    }
}).mount('#app');
