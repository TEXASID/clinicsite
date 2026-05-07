const { createApp, ref } = Vue;

createApp({
    setup() {
        const currentPage = ref('home');
        const isLoggedIn = ref(false);
        const loginError = ref('');
        const loginSuccess = ref('');

        // Login form
        const loginForm = ref({
            username: '',
            password: ''
        });

        // Stats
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

        // Patient form
        const patient = ref({
            name: '',
            phone: '',
            department: '',
            priority: 'normal',
            reason: ''
        });

        // Queue
        const queue = ref([
            { id: 1, queueNumber: 101, name: 'John Smith', department: 'General Medicine', priority: 'normal', waitTime: 15 },
            { id: 2, queueNumber: 102, name: 'Sarah Johnson', department: 'Pediatrics', priority: 'urgent', waitTime: 10 },
            { id: 3, queueNumber: 103, name: 'Michael Brown', department: 'Cardiology', priority: 'normal', waitTime: 5 }
        ]);

        const currentSession = ref({
            patient: queue.value[0],
            startTime: '10:30 AM'
        });

        // Authentication methods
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

        // Methods
        const registerPatient = () => {
            alert(`Patient ${patient.value.name} registered successfully! Queue number: #${Math.floor(Math.random() * 1000) + 1}`);
            // Reset form
            patient.value = {
                name: '',
                phone: '',
                department: '',
                priority: 'normal',
                reason: ''
            };
        };

        const serveNext = () => {
            if (queue.value.length > 0) {
                const served = queue.value.shift();
                alert(`Now serving: ${served.name} (Queue #${served.queueNumber})`);
            } else {
                alert('No patients in queue!');
            }
        };

        const startSession = () => {
            if (queue.value.length > 0) {
                currentSession.value.patient = queue.value[0];
                currentSession.value.startTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                alert('Session started!');
            }
        };

        const endSession = () => {
            if (currentSession.value.patient) {
                alert(`Session completed for ${currentSession.value.patient.name}`);
                currentSession.value.patient = null;
            }
        };

        const addDoctor = () => alert('Add Doctor functionality');
        const manageDepartments = () => alert('Manage Departments functionality');
        const viewReports = () => alert('View Reports functionality');
        const systemSettings = () => alert('System Settings functionality');

        return {
            currentPage,
            isLoggedIn,
            loginError,
            loginSuccess,
            loginForm,
            stats,
            doctorStats,
            adminStats,
            patient,
            queue,
            currentSession,
            login,
            logout,
            checkAdminAccess,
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
