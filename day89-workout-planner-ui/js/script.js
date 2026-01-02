// Workout Planner Application
class WorkoutPlanner {
    constructor() {
        this.exercises = this.loadDemoExercises();
        this.workoutPlans = this.loadDemoPlans();
        this.todayWorkout = this.loadTodayWorkout();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderTodayWorkout();
        this.renderWorkoutPlans();
        this.renderExerciseLibrary();
        this.renderProgressChart();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const view = item.getAttribute('data-view');
                this.switchView(view);
                
                document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
            });
        });

        // Modal close buttons
        document.getElementById('close-exercise-modal')?.addEventListener('click', () => {
            this.closeModal('exercise-modal');
        });

        document.getElementById('close-add-exercise-modal')?.addEventListener('click', () => {
            this.closeModal('add-exercise-modal');
        });

        // Close modal on outside click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Exercise search
        document.getElementById('exercise-search')?.addEventListener('input', (e) => {
            this.filterExercises(e.target.value);
        });

        // Exercise filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                this.filterExercisesByCategory(filter);
            });
        });

        // Start workout button
        document.getElementById('start-workout-btn')?.addEventListener('click', () => {
            alert('Workout started! Timer and tracking features would be implemented here.');
        });
    }

    switchView(viewName) {
        document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }
    }

    loadDemoExercises() {
        return [
            {
                id: 1,
                name: 'Bench Press',
                muscleGroup: 'chest',
                equipment: 'Barbell',
                difficulty: 'Intermediate',
                icon: 'fas fa-dumbbell',
                instructions: 'Lie on bench, lower bar to chest, press up. Keep core tight and maintain control.'
            },
            {
                id: 2,
                name: 'Squats',
                muscleGroup: 'legs',
                equipment: 'Bodyweight/Barbell',
                difficulty: 'Beginner',
                icon: 'fas fa-running',
                instructions: 'Stand with feet shoulder-width apart, lower down as if sitting in a chair, return to standing.'
            },
            {
                id: 3,
                name: 'Deadlift',
                muscleGroup: 'back',
                equipment: 'Barbell',
                difficulty: 'Advanced',
                icon: 'fas fa-weight-hanging',
                instructions: 'Stand with feet hip-width, grip bar, lift with straight back, return to ground.'
            },
            {
                id: 4,
                name: 'Pull-ups',
                muscleGroup: 'back',
                equipment: 'Pull-up Bar',
                difficulty: 'Intermediate',
                icon: 'fas fa-hand-rock',
                instructions: 'Hang from bar, pull body up until chin clears bar, lower with control.'
            },
            {
                id: 5,
                name: 'Shoulder Press',
                muscleGroup: 'shoulders',
                equipment: 'Dumbbells',
                difficulty: 'Intermediate',
                icon: 'fas fa-dumbbell',
                instructions: 'Press weights overhead, lower to shoulder level, repeat. Keep core engaged.'
            },
            {
                id: 6,
                name: 'Bicep Curls',
                muscleGroup: 'arms',
                equipment: 'Dumbbells',
                difficulty: 'Beginner',
                icon: 'fas fa-hand-paper',
                instructions: 'Hold weights at sides, curl up to shoulders, lower slowly.'
            },
            {
                id: 7,
                name: 'Running',
                muscleGroup: 'cardio',
                equipment: 'None',
                difficulty: 'Beginner',
                icon: 'fas fa-running',
                instructions: 'Maintain steady pace, focus on breathing, land on midfoot.'
            },
            {
                id: 8,
                name: 'Plank',
                muscleGroup: 'cardio',
                equipment: 'None',
                difficulty: 'Beginner',
                icon: 'fas fa-stopwatch',
                instructions: 'Hold body in straight line, engage core, breathe normally.'
            }
        ];
    }

    loadDemoPlans() {
        return [
            {
                id: 1,
                name: 'Full Body Strength',
                difficulty: 'Intermediate',
                duration: '45 min',
                exercises: 6,
                frequency: '3x/week'
            },
            {
                id: 2,
                name: 'Upper Body Focus',
                difficulty: 'Intermediate',
                duration: '40 min',
                exercises: 5,
                frequency: '2x/week'
            },
            {
                id: 3,
                name: 'Cardio Blast',
                difficulty: 'Beginner',
                duration: '30 min',
                exercises: 4,
                frequency: '4x/week'
            },
            {
                id: 4,
                name: 'Leg Day',
                difficulty: 'Advanced',
                duration: '60 min',
                exercises: 7,
                frequency: '2x/week'
            }
        ];
    }

    loadTodayWorkout() {
        return {
            exercises: [
                { id: 1, name: 'Bench Press', sets: 4, reps: 8, weight: 80, rest: 90, completed: false },
                { id: 2, name: 'Squats', sets: 4, reps: 10, weight: 100, rest: 90, completed: false },
                { id: 3, name: 'Pull-ups', sets: 3, reps: 8, weight: 0, rest: 60, completed: false },
                { id: 4, name: 'Shoulder Press', sets: 3, reps: 10, weight: 25, rest: 60, completed: false },
                { id: 5, name: 'Bicep Curls', sets: 3, reps: 12, weight: 15, rest: 45, completed: false },
                { id: 6, name: 'Plank', sets: 3, reps: 60, weight: 0, rest: 30, completed: false }
            ]
        };
    }

    renderTodayWorkout() {
        const container = document.getElementById('today-exercises');
        if (!container) return;

        container.innerHTML = this.todayWorkout.exercises.map(exercise => {
            const exerciseData = this.exercises.find(e => e.id === exercise.id);
            const sets = Array(exercise.sets).fill(null).map((_, i) => ({
                number: i + 1,
                reps: exercise.reps,
                weight: exercise.weight,
                completed: false
            }));

            return `
                <div class="exercise-card">
                    <div class="exercise-header">
                        <div class="exercise-title">
                            <div class="exercise-icon">
                                <i class="${exerciseData?.icon || 'fas fa-dumbbell'}"></i>
                            </div>
                            <div class="exercise-info">
                                <h3>${exercise.name}</h3>
                                <p>${exercise.sets} sets × ${exercise.reps} reps ${exercise.weight > 0 ? `@ ${exercise.weight}kg` : ''}</p>
                            </div>
                        </div>
                        <div class="exercise-actions">
                            <button class="action-btn" onclick="workoutPlanner.showExerciseDetail(${exercise.id})">
                                <i class="fas fa-info-circle"></i>
                            </button>
                            <button class="action-btn">
                                <i class="fas fa-edit"></i>
                            </button>
                        </div>
                    </div>
                    <div class="exercise-sets">
                        ${sets.map(set => `
                            <div class="set-item" onclick="workoutPlanner.toggleSet(${exercise.id}, ${set.number})">
                                <div class="set-number">Set ${set.number}</div>
                                <div class="set-details">${set.reps} reps ${set.weight > 0 ? `@ ${set.weight}kg` : ''}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderWorkoutPlans() {
        const container = document.getElementById('plans-grid');
        if (!container) return;

        container.innerHTML = this.workoutPlans.map(plan => {
            const badgeClass = `badge-${plan.difficulty.toLowerCase()}`;
            return `
                <div class="plan-card" onclick="workoutPlanner.selectPlan(${plan.id})">
                    <div class="plan-header">
                        <div>
                            <h3 class="plan-title">${plan.name}</h3>
                            <span class="plan-badge ${badgeClass}">${plan.difficulty}</span>
                        </div>
                    </div>
                    <div class="plan-stats">
                        <div class="plan-stat">
                            <span class="plan-stat-value">${plan.duration}</span>
                            <span class="plan-stat-label">Duration</span>
                        </div>
                        <div class="plan-stat">
                            <span class="plan-stat-value">${plan.exercises}</span>
                            <span class="plan-stat-label">Exercises</span>
                        </div>
                        <div class="plan-stat">
                            <span class="plan-stat-value">${plan.frequency}</span>
                            <span class="plan-stat-label">Frequency</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderExerciseLibrary() {
        const container = document.getElementById('exercises-grid');
        if (!container) return;

        container.innerHTML = this.exercises.map(exercise => `
            <div class="exercise-item" onclick="workoutPlanner.showExerciseDetail(${exercise.id})">
                <div class="exercise-item-header">
                    <div class="exercise-item-icon">
                        <i class="${exercise.icon}"></i>
                    </div>
                    <div>
                        <div class="exercise-item-name">${exercise.name}</div>
                        <div class="exercise-item-meta">
                            <span>${exercise.muscleGroup}</span>
                            <span>•</span>
                            <span>${exercise.equipment}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderProgressChart() {
        const container = document.getElementById('progress-chart');
        if (!container) return;

        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const data = [45, 60, 30, 75, 50, 0, 0]; // Sample data

        container.innerHTML = days.map((day, index) => {
            const height = (data[index] / 75) * 100;
            return `
                <div class="chart-bar" style="height: ${height}%" title="${data[index]} min">
                    <div class="chart-bar-label">${day}</div>
                </div>
            `;
        }).join('');
    }

    showExerciseDetail(exerciseId) {
        const exercise = this.exercises.find(e => e.id === exerciseId);
        if (!exercise) return;

        document.getElementById('modal-exercise-name').textContent = exercise.name;
        document.getElementById('modal-muscle-group').textContent = exercise.muscleGroup.charAt(0).toUpperCase() + exercise.muscleGroup.slice(1);
        document.getElementById('modal-equipment').textContent = exercise.equipment;
        document.getElementById('modal-difficulty').textContent = exercise.difficulty;
        document.getElementById('modal-instructions').textContent = exercise.instructions;

        this.openModal('exercise-modal');
    }

    toggleSet(exerciseId, setNumber) {
        const exercise = this.todayWorkout.exercises.find(e => e.id === exerciseId);
        if (!exercise) return;

        // Toggle set completion (simplified - in real app would track each set)
        const setElements = document.querySelectorAll(`.exercise-card[data-exercise="${exerciseId}"] .set-item`);
        // This is a simplified version - you'd want to track each set individually
        alert(`Set ${setNumber} of ${exercise.name} completed!`);
    }

    filterExercises(searchTerm) {
        const filtered = this.exercises.filter(exercise =>
            exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            exercise.muscleGroup.toLowerCase().includes(searchTerm.toLowerCase())
        );
        this.renderFilteredExercises(filtered);
    }

    filterExercisesByCategory(category) {
        if (category === 'all') {
            this.renderFilteredExercises(this.exercises);
        } else {
            const filtered = this.exercises.filter(exercise => exercise.muscleGroup === category);
            this.renderFilteredExercises(filtered);
        }
    }

    renderFilteredExercises(exercises) {
        const container = document.getElementById('exercises-grid');
        if (!container) return;

        container.innerHTML = exercises.map(exercise => `
            <div class="exercise-item" onclick="workoutPlanner.showExerciseDetail(${exercise.id})">
                <div class="exercise-item-header">
                    <div class="exercise-item-icon">
                        <i class="${exercise.icon}"></i>
                    </div>
                    <div>
                        <div class="exercise-item-name">${exercise.name}</div>
                        <div class="exercise-item-meta">
                            <span>${exercise.muscleGroup}</span>
                            <span>•</span>
                            <span>${exercise.equipment}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    selectPlan(planId) {
        const plan = this.workoutPlans.find(p => p.id === planId);
        if (plan) {
            alert(`Selected plan: ${plan.name}. This would load the plan as today's workout.`);
        }
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }
}

// Initialize the app
let workoutPlanner;
document.addEventListener('DOMContentLoaded', () => {
    workoutPlanner = new WorkoutPlanner();
});

