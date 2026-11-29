/* ============================================================
   EDIT HERE to update the site. Both index.html and publication.html read this file.

   PUBLICATIONS
   - breakdown: 'live' = "View interactive breakdown" button works
                'soon' = shows "breakdown coming soon"
                null   = no breakdown for this paper
   - citation: full reference shown (with a copy button) at the bottom of the breakdown page
   - slug must match a renderer in publication.html (only needed when breakdown is 'live')

   TALKS
   - Paste ONE of these once a recording is uploaded, and it becomes watchable:
       youtube: 'VIDEO_ID'   (the part after v= in the YouTube link; unlisted is fine)
       drive:   'FILE_ID'    (the long ID in the Google Drive share link)
   ============================================================ */
const PUBLICATIONS = [
  { slug:'fooled-by-frequency', crumb:'Thesis Research · Submitted',
    title:'Fooled by Frequency—or Enlightened by It?',
    authors:'Nikitin, D., & Fukuda, K.', venue:'PsyArXiv preprint (submitted to Psychological Science)', year:2026, status:'Submitted',
    url:'https://doi.org/10.31234/osf.io/9xhwb_v2', breakdown:'soon',
    summary:"Why the option you've seen more often feels more trustworthy, and why that instinct is smarter than it sounds." },
  { slug:'spine-mortality-80', crumb:'Spine Open · 2026',
    title:'Early Postoperative Mortality and Morbidity Following Elective Spine Surgery in Patients Over 80 Years of Age',
    authors:'Nikitin, D., Bermudez-Hiu, A., Koziarz, F., Jiang, F., & Oitment, C.', venue:'Spine Open, 2(1)', year:2026, status:'Published',
    url:'https://journals.lww.com/spineopen/fulltext/2026/03010/early_postoperative_mortality_and_morbidity.5.aspx', breakdown:'live',
    citation:'Nikitin, D., Bermudez-Hiu, A., Koziarz, F., Jiang, F., & Oitment, C. (2026). Early postoperative mortality and morbidity following elective spine surgery in patients over 80 years of age. Spine Open, 2(1). https://doi.org/10.1097/bn9.0000000000000044',
    summary:'What happens after elective spine surgery in your 80s and beyond? A meta-analysis of 89,529 patients, explained.' },
  { slug:'thoracolumbar-infection', crumb:'JAAOS Global Research & Reviews · Accepted',
    title:'Surgical Decision-Making in the Infected Thoracolumbar Spine: Managing Deep Surgical Site Infection After Instrumented Fusion',
    authors:'Oitment, C., Nikitin, D., Bermudez-Hiu, A., & Jiang, F.', venue:'JAAOS Global Research & Reviews', year:2026, status:'Accepted',
    url:'https://journals.lww.com/jaaosglobal/pages/default.aspx', breakdown:'soon', summary:'' },
  { title:'Post-Void Residual Volume and Bladder Function in Adults with Chronic Degenerative Lumbar Spinal Stenosis Undergoing Decompressive Surgery: A Systematic Review and Meta-Analysis',
    authors:'Bhangu, M., Bermudez-Hiu, A., Nikitin, D., Bruk, Y., Jiang, F., Fehlings, M., Cenic, A., & Oitment, C.', venue:'North American Spine Society Journal, 100966', year:2026, status:'Published',
    url:'https://doi.org/10.1016/j.xnsj.2026.100966', breakdown:null },
  { slug:'dcm-mental-health', crumb:'NASSJ · 2026', summary:'How do people with a compressed spinal cord in the neck feel mentally before and after surgery, and how rarely is that actually measured?',
    citation:'Oitment, C., Liu, K., Bermudez-Hiu, A., Bhangu, M. M., Solmi, M., Nikitin, D., Bhanot, K., Bruk, Y., Jiang, F., & Fehlings, M. G. (2026). Mental health in degenerative cervical myelopathy: A systematic review and meta-analysis of preoperative burden and assessment gaps. North American Spine Society Journal (NASSJ), 28, 100965. https://doi.org/10.1016/j.xnsj.2026.100965',
    title:'Mental Health in Degenerative Cervical Myelopathy: A Systematic Review and Meta-Analysis of Preoperative Burden and Assessment Gaps',
    authors:'Oitment, C., Liu, K., Bermudez-Hiu, A., Bhangu, M., Solmi, M., Nikitin, D., Bhanot, K., Bruk, Y., Jiang, F., & Fehlings, M.', venue:'North American Spine Society Journal, 100965', year:2026, status:'Published',
    url:'https://doi.org/10.1016/j.xnsj.2026.100965', breakdown:'live' },
  { title:'Patient Satisfaction After Lumbar Microdiscectomy: A Systematic Review',
    authors:'Bermudez-Hiu, A., Nikitin, D., Bhangu, M., Bruk, Y., Power, R., Benag, V., Huynh, T. H., Jiang, F., Fehlings, M., Cenic, A., & Oitment, C.', venue:'Spine Open', year:2026, status:'Accepted',
    url:'', breakdown:null }
];

const TALKS = [
  { title:'Fooled by Frequency—or Enlightened by It?',
    venue:'Society for Judgment and Decision Making', place:'San Diego, California', year:2026, youtube:'FDjVxhMY8vQ', drive:'' },
  { title:'Fooled or Enlightened by Frequency: When Frequency Tricks Decision-Making',
    venue:'Canadian Society for Brain, Behaviour and Cognitive Science', place:'York University', year:2026, youtube:'', drive:'' },
  { title:'Perioperative Morbidity and Mortality Following Elective Spinal Surgery in Octogenarians and Beyond: A Systematic Review and Meta-Analysis',
    venue:'Global Spine Congress (GSC)', place:'Istanbul, Turkey', year:2026, youtube:'', drive:'' }
];
