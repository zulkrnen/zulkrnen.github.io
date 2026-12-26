// Block types: text, list, steps, gantt, table. Copy _template.js for a new project.
export default {
  title: 'Brainwave Signal Analysis Using AI to Evaluate Cognitive and Emotional Responses in Children Aged 2-7 to Visual and Auditory Stimuli',
  name: 'NeuroSense: The Brain IMDb',
  showFullTitle: true,
  meta: { 'Type': 'Final Year Design Project (FYDP)', 'Thesis': 'BS Electrical Engineering, IEECE, University of the Punjab', 'Supervisor': 'Dr. Danish Arif', 'Team': 'Hadia Shahid, Muhammad Shafran, Syed Zulqarnain Haider' },
  sections: [
    { heading: 'Where it started', type: 'text', body: 'It began with an idea discussed with our supervisor: how do cartoons, CoComelon in particular, affect children’s brain states? Do they soothe, hold focus, or something else?' },
    { heading: 'Problem', type: 'text', body: 'Ages 2–7 matter for development, and parents report repeated dialogue, short attention and behaviour changes around screen content. Opinions are common; objective measurement is not.' },
    { heading: 'My role', type: 'text', body: 'Primary responsibility for research and technical execution: study design, most of the EEG processing and model work, the Hugging Face demo, and the proposal, thesis and paper draft.' },
    { heading: 'Pivots', type: 'table', head: ['From', 'To', 'Why'], rows: [
      ['How do cartoons affect children’s brains?', 'Relate EEG patterns to observed mental states under expert-advised stimuli', 'A narrower question we could label and test'],
      ['Initial data-collection procedure', 'Revised procedure for school sessions', 'Pilot observations, psychologist input and recording constraints'],
      ['Detect responses, then apply remedial stimuli', 'Classify five states', 'Remedial stimuli remained future work'],
      ['Data collection Jan to mid-Mar 2025', 'School sessions from around April into summer', 'Approvals were delayed by privacy and safety concerns'] ] },
    { heading: 'Original plan', type: 'gantt', months: ['Oct 24','Nov','Dec','Jan 25','Feb','Mar','Apr','May','Jun'], rows: [
      ['Research & requirements',0,1], ['Idea finalised',1,1.5], ['Hardware research to testing',1.5,3], ['Proposal',3,3.3], ['Data collection',3.3,5.3], ['Data refinement',5.3,6], ['AI model',6,7], ['Software & integration',7,8], ['Deployment & documentation',8,9] ] },
    { heading: 'Data collection', type: 'list', items: ['60 children across three school campuses', 'Pilot first, to settle the recording process', 'Names removed from data files; metadata stored separately', 'Hard parts: headset disconnections, movement, distracted children'] },
    { heading: 'Pipeline', type: 'steps', items: ['Align timestamps and offsets', 'Drop poor-signal and blink-affected samples', 'Resample to a 10 ms grid', 'Label, augment, z-score per file', 'Split files 70/15/15', 'Window: 200 samples, stride 100', 'Train CNN + GRU with class weights and early stopping'] },
    { heading: 'Experiments', type: 'list', items: ['Classical machine-learning models and recurrent deep-learning architectures', 'Iterative architecture and hyperparameter tuning', 'Augmentation for class imbalance and refined categories'] },
    { heading: 'Results', type: 'table', head: ['State', 'Recall'], rows: [['Normal','55%'], ['Focused','47%'], ['Meditation','30%'], ['Funny','19%'], ['Sad','10%']] },
    { heading: 'Reading the results', type: 'text', body: 'Test accuracy was about 40% over 3,220 windows. Always guessing the largest class would score about 33%, so the model learned some signal but is far from dependable, especially for the smaller classes.' },
    { heading: 'What I would do next', type: 'list', items: ['Collect more examples of the weak classes', 'Split by child before any augmentation', 'Compare against a simple band-power baseline'] },
  ],
};
