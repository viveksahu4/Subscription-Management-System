import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Calculators.css';

const TOOLS = [
  { id: 'calories', label: 'Daily Caloric Intake', short: 'TDEE & Goals' },
  { id: 'bmi', label: 'Body Mass Index', short: 'BMI Score' },
  { id: 'bodyfat', label: 'Body Fat Estimate', short: 'Composition %' },
  { id: 'burned', label: 'Calories Burned', short: 'Session Burn' },
  { id: 'orm', label: 'One-Rep Max', short: 'Strength 1RM' },
];

const ACTIVITY_LABELS = {
  '1.2': 'Sedentary (little/no exercise)',
  '1.375': 'Light (1-3 days/week)',
  '1.55': 'Moderate (3-5 days/week)',
  '1.725': 'Very active (6-7 days/week)',
  '1.9': 'Extra active (athlete)',
};

const WORKOUT_METS = [
  { label: 'CrossFit / HIIT', met: 8.5 },
  { label: 'Spinning / Cycling', met: 8.0 },
  { label: 'Running (Moderate)', met: 9.5 },
  { label: 'Strength Training', met: 6.0 },
  { label: 'Swimming Laps', met: 7.0 },
  { label: 'Zumba / Bhangra', met: 6.5 },
  { label: 'Power Yoga', met: 4.0 },
];

const getBmiBadge = (bmi) => {
  if (bmi < 18.5) return { text: 'Underweight', tone: 'warn' };
  if (bmi < 25) return { text: 'Healthy Range', tone: 'good' };
  if (bmi < 30) return { text: 'Overweight', tone: 'warn' };
  return { text: 'Obese Range', tone: 'danger' };
};

const Calculators = () => {
  const [activeTool, setActiveTool] = useState('calories');
  const [unit, setUnit] = useState('metric');
  const [age, setAge] = useState('25');
  const [gender, setGender] = useState('male');
  const [weight, setWeight] = useState('70');
  const [height, setHeight] = useState('172');
  const [activity, setActivity] = useState('1.55');
  const [goal, setGoal] = useState('maintain');
  const [workoutMet, setWorkoutMet] = useState('8.5');
  const [duration, setDuration] = useState('45');
  const [liftWeight, setLiftWeight] = useState('60');
  const [reps, setReps] = useState('8');
  const [output, setOutput] = useState(null);

  const toKg = (val) => (unit === 'metric' ? val : val * 0.453592);
  const toCm = (val) => (unit === 'metric' ? val : val * 2.54);

  const switchTool = (id) => {
    setActiveTool(id);
    setOutput(null);
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const wKg = toKg(parseFloat(weight));
    const hCm = toCm(parseFloat(height));
    const a = parseFloat(age);

    if (activeTool === 'calories') {
      if (!wKg || !hCm || !a) return;
      const bmr =
        gender === 'male'
          ? 10 * wKg + 6.25 * hCm - 5 * a + 5
          : 10 * wKg + 6.25 * hCm - 5 * a - 161;
      let tdee = bmr * parseFloat(activity);
      if (goal === 'lose') tdee *= 0.85;
      if (goal === 'gain') tdee *= 1.15;
      setOutput({
        title: 'Target Daily Caloric Intake',
        value: Math.round(tdee).toLocaleString(),
        unit: 'kcal / day',
        badge: { text: `BMR: ${Math.round(bmr)} kcal`, tone: 'neutral' },
        note: 'Estimated using the Mifflin-St Jeor formula adjusted for your activity and goal.',
      });
    } else if (activeTool === 'bmi') {
      if (!wKg || !hCm) return;
      const bmi = wKg / Math.pow(hCm / 100, 2);
      const rounded = Number(bmi.toFixed(1));
      setOutput({
        title: 'Body Mass Index (BMI)',
        value: rounded,
        unit: 'kg/m²',
        badge: getBmiBadge(rounded),
        note: 'Healthy adult BMI typically sits between 18.5 and 24.9 kg/m².',
      });
    } else if (activeTool === 'bodyfat') {
      if (!wKg || !hCm || !a) return;
      const bmi = wKg / Math.pow(hCm / 100, 2);
      const bf = 1.2 * bmi + 0.23 * a - 10.8 * (gender === 'male' ? 1 : 0) - 5.4;
      const clamped = Math.max(4, Number(bf.toFixed(1)));
      setOutput({
        title: 'Estimated Body Fat',
        value: `${clamped}%`,
        unit: 'body fat',
        badge: { text: gender === 'male' ? 'Target: 10–20%' : 'Target: 18–28%', tone: 'neutral' },
        note: 'Estimated from BMI, age, and gender. Ask our trainers for a caliper check in-club.',
      });
    } else if (activeTool === 'burned') {
      const mins = parseFloat(duration);
      const met = parseFloat(workoutMet);
      if (!wKg || !mins || !met) return;
      const burned = Math.round(met * wKg * (mins / 60));
      setOutput({
        title: 'Estimated Calories Burned',
        value: burned.toLocaleString(),
        unit: 'kcal',
        badge: { text: `${mins} min session`, tone: 'good' },
        note: 'Actual expenditure varies with heart rate, intensity, and rest intervals.',
      });
    } else if (activeTool === 'orm') {
      const lw = parseFloat(liftWeight);
      const r = parseInt(reps, 10);
      if (!lw || !r) return;
      const oneRm = r === 1 ? lw : lw * (1 + r / 30);
      const rounded = Math.round(oneRm);
      const wtUnit = unit === 'metric' ? 'kg' : 'lbs';
      setOutput({
        title: 'Estimated One-Rep Max (1RM)',
        value: rounded,
        unit: wtUnit,
        badge: {
          text: `85% Work Set: ${Math.round(rounded * 0.85)} ${wtUnit} • 75%: ${Math.round(rounded * 0.75)} ${wtUnit}`,
          tone: 'neutral',
        },
        note: 'Calculated with the Epley strength formula. Always warm up before heavy attempts.',
      });
    }
  };

  const weightLabel = unit === 'metric' ? 'Weight (kg)' : 'Weight (lbs)';
  const heightLabel = unit === 'metric' ? 'Height (cm)' : 'Height (in)';
  const liftLabel = unit === 'metric' ? 'Lifted Weight (kg)' : 'Lifted Weight (lbs)';

  return (
    <div className="calculators-page">
      <section className="calculators-hero">
        <div className="calculators-hero-inner">
          <span className="calculators-eyebrow">FREE FITNESS TOOLS</span>
          <h1>Fitness &amp; Nutrition Calculators</h1>
          <p>
            Calculate your daily calorie target, BMI, body fat percentage, workout calorie burn, and
            strength 1-Rep Max so your training and diet stay dialed in.
          </p>
        </div>
      </section>

      <section className="calculator-section">
        {/* Tool Selector Tabs */}
        <div className="calculator-tabs" role="tablist" aria-label="Select calculator">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={activeTool === tool.id}
              className={`calc-tab-btn ${activeTool === tool.id ? 'is-active' : ''}`}
              onClick={() => switchTool(tool.id)}
            >
              <strong>{tool.label}</strong>
              <span>{tool.short}</span>
            </button>
          ))}
        </div>

        <div className="calculator-container">
          <div className="calc-card">
            <div className="calc-card-head">
              <h3>{TOOLS.find((t) => t.id === activeTool)?.label}</h3>
              <div className="calc-unit-pill" role="group" aria-label="Measurement units">
                <button
                  type="button"
                  className={unit === 'metric' ? 'is-active' : ''}
                  onClick={() => setUnit('metric')}
                >
                  Metric
                </button>
                <button
                  type="button"
                  className={unit === 'imperial' ? 'is-active' : ''}
                  onClick={() => setUnit('imperial')}
                >
                  Imperial
                </button>
              </div>
            </div>

            <form className="calc-form" onSubmit={handleCalculate}>
              {(activeTool === 'calories' || activeTool === 'bodyfat') && (
                <div className="calc-form-row">
                  <div className="calc-field">
                    <label htmlFor="calc-age">Age</label>
                    <input
                      id="calc-age"
                      type="number"
                      min="12"
                      max="100"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      required
                    />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calc-gender">Gender</label>
                    <select
                      id="calc-gender"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
              )}

              {(activeTool === 'calories' ||
                activeTool === 'bmi' ||
                activeTool === 'bodyfat') && (
                <div className="calc-form-row">
                  <div className="calc-field">
                    <label htmlFor="calc-weight">{weightLabel}</label>
                    <input
                      id="calc-weight"
                      type="number"
                      step="0.1"
                      min="20"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      required
                    />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calc-height">{heightLabel}</label>
                    <input
                      id="calc-height"
                      type="number"
                      step="0.1"
                      min="40"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {activeTool === 'calories' && (
                <div className="calc-form-row">
                  <div className="calc-field">
                    <label htmlFor="calc-goal">Goal</label>
                    <select id="calc-goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
                      <option value="lose">Lose Fat (-15%)</option>
                      <option value="maintain">Maintain Weight</option>
                      <option value="gain">Gain Lean Muscle (+15%)</option>
                    </select>
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calc-activity">Activity Level</label>
                    <select
                      id="calc-activity"
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                    >
                      {Object.entries(ACTIVITY_LABELS).map(([v, l]) => (
                        <option key={v} value={v}>{l}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {activeTool === 'burned' && (
                <>
                  <div className="calc-field">
                    <label htmlFor="calc-activity-type">Workout Type</label>
                    <select
                      id="calc-activity-type"
                      value={workoutMet}
                      onChange={(e) => setWorkoutMet(e.target.value)}
                    >
                      {WORKOUT_METS.map((w) => (
                        <option key={w.label} value={w.met}>{w.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="calc-form-row">
                    <div className="calc-field">
                      <label htmlFor="calc-burn-weight">{weightLabel}</label>
                      <input
                        id="calc-burn-weight"
                        type="number"
                        step="0.1"
                        min="20"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        required
                      />
                    </div>
                    <div className="calc-field">
                      <label htmlFor="calc-duration">Duration (minutes)</label>
                      <input
                        id="calc-duration"
                        type="number"
                        min="5"
                        max="300"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTool === 'orm' && (
                <div className="calc-form-row">
                  <div className="calc-field">
                    <label htmlFor="calc-lift">{liftLabel}</label>
                    <input
                      id="calc-lift"
                      type="number"
                      step="0.5"
                      min="1"
                      value={liftWeight}
                      onChange={(e) => setLiftWeight(e.target.value)}
                      required
                    />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="calc-reps">Repetitions (1–15)</label>
                    <input
                      id="calc-reps"
                      type="number"
                      min="1"
                      max="15"
                      value={reps}
                      onChange={(e) => setReps(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <button type="submit" className="calc-submit-btn">
                Calculate Result
              </button>
            </form>
          </div>

          <div className="calc-result-card">
            <span className="calc-result-kicker">YOUR RESULT</span>
            <h3>{output ? output.title : TOOLS.find((t) => t.id === activeTool)?.label}</h3>

            {output ? (
              <>
                <div className="calc-result-number">
                  <strong>{output.value}</strong>
                  <span>{output.unit}</span>
                </div>
                {output.badge && (
                  <span className={`calc-badge calc-badge--${output.badge.tone}`}>
                    {output.badge.text}
                  </span>
                )}
                <p className="calc-result-note">{output.note}</p>
              </>
            ) : (
              <div className="calc-result-empty">
                <div className="calc-empty-circle">?</div>
                <p>Enter your metrics and click <strong>Calculate Result</strong> to see your personalized numbers.</p>
              </div>
            )}

            <div className="calc-result-footer">
              <span>Want a coach to build your plan?</span>
              <Link to="/diet">Explore Diet Counseling →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calculators;
