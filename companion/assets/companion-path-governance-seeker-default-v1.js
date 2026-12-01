/*! companion-path-governance-seeker-default-v1.js · align Slim gate with path progress
 * Default seeker · Daʿī shows all · educational only
 */
(function(w,d){
  "use strict";
  if (w.__COMPANION_PATH_GOV_SEEKER_DEFAULT__) return;
  w.__COMPANION_PATH_GOV_SEEKER_DEFAULT__ = true;
  try {
    if (!localStorage.getItem("clarity_path_v1") && !localStorage.getItem("cu_companion_path_v1")) {
      localStorage.setItem("cu_companion_path_v1", "seeker");
    }
  } catch(e){}
})(window, document);
