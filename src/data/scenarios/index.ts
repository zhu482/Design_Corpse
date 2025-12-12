import { Scenario } from '../../../types';
import { CORP_SCENARIOS } from './corporate';
import { FREELANCE_SCENARIOS } from './freelance';
import { RESIGN_SCENARIOS } from './resign';
import { 
  CRYPTO_SCENARIOS, 
  MICRO_DRAMA_SCENARIOS, 
  MEGA_APP_SCENARIOS, 
  X_PLATFORM_SCENARIOS, 
  METAPHYSICS_SCENARIOS, 
  LIVE_SCENARIOS, 
  REMOTE_SCENARIOS 
} from './online';
import { 
  DELIVERY_SCENARIOS, 
  STALL_SCENARIOS, 
  SECURITY_SCENARIOS, 
  CULT_SCENARIOS, 
  GYM_SCENARIOS 
} from './offline';
import { HOME_SCENARIOS } from './home';
import { COMMON_SCENARIOS } from './common';

// Central Registry for all scenarios
// 当新的 AI 添加新的剧情文件时，只需要在这里引入并合并即可
export const ALL_SCENARIOS: Record<string, Scenario> = {
  ...COMMON_SCENARIOS, // Overrides START
  ...CORP_SCENARIOS,
  ...FREELANCE_SCENARIOS,
  ...RESIGN_SCENARIOS,
  ...CRYPTO_SCENARIOS,
  ...MICRO_DRAMA_SCENARIOS,
  ...MEGA_APP_SCENARIOS,
  ...X_PLATFORM_SCENARIOS,
  ...METAPHYSICS_SCENARIOS,
  ...LIVE_SCENARIOS,
  ...REMOTE_SCENARIOS,
  ...DELIVERY_SCENARIOS,
  ...STALL_SCENARIOS,
  ...SECURITY_SCENARIOS,
  ...CULT_SCENARIOS,
  ...GYM_SCENARIOS,
  ...HOME_SCENARIOS,
};