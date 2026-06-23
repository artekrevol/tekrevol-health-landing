// Registry of full inner pages keyed by route.
// Routes present here render the full <FullInnerPage> template;
// any inner route NOT listed falls through to the generic placeholder.
// All eight inner routes are now registered → GenericInnerPage is unused.
import denialPrevention from './denialPrevention'
import documentation from './documentation'
import caregiverRetention from './caregiverRetention'
import eligibility from './eligibility'
import referralIntake from './referralIntake'
import scheduling from './scheduling'
import evvCompliance from './evvCompliance'
import familyPortal from './familyPortal'

export const fullPages = {
  '/denial-prevention': denialPrevention,
  '/documentation': documentation,
  '/caregiver-retention': caregiverRetention,
  '/eligibility': eligibility,
  '/referral-intake': referralIntake,
  '/scheduling': scheduling,
  '/evv-compliance': evvCompliance,
  '/family-portal': familyPortal,
}
