function normalize(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");
}

function normalizeCategory(value) {
  const normalized = normalize(value);

  if (normalized === "obc ncl" || normalized === "obc-ncl") {
    return "obc";
  }

  return normalized;
}

function matchesArray(array, value) {
  if (!Array.isArray(array) || array.length === 0) {
    return false;
  }

  const target = normalizeCategory(value);

  return array.some((item) => normalizeCategory(item) === target);
}

function matchesState(states, profileState) {
  if (!Array.isArray(states) || states.length === 0) {
    return true;
  }

  if (states.some((state) => normalize(state) === "all india")) {
    return true;
  }

  return states.some((state) => normalize(state) === normalize(profileState));
}

function matchesEducation(levels, profileEducation) {
  if (!Array.isArray(levels) || levels.length === 0) {
    return true;
  }

  const profile = normalize(profileEducation);

  if (!profile) {
    return false;
  }

  return levels.some((level) => {
    const target = normalize(level);

    return (
      target === profile || target.includes(profile) || profile.includes(target)
    );
  });
}

function matchesCourse(profileCourse, allowedCourses) {
  if (!Array.isArray(allowedCourses) || allowedCourses.length === 0) {
    return true;
  }

  const course = normalize(profileCourse);

  if (!course) {
    return false;
  }

  if (
    course.includes("cse") &&
    allowedCourses.some((item) => normalize(item).includes("computer science"))
  ) {
    return true;
  }

  if (
    course.includes("ai") &&
    allowedCourses.some((item) =>
      normalize(item).includes("artificial intelligence"),
    )
  ) {
    return true;
  }

  return allowedCourses.some((allowed) => {
    const target = normalize(allowed);

    return course.includes(target) || target.includes(course);
  });
}

export function evaluateScholarship(profile, scholarship) {
  const reasons = [];
  const warnings = [];
  const failedConditions = [];

  let score = 0;
  let totalChecks = 0;

  // ---------------------------------------------
  // DATA QUALITY / VERIFICATION GATE
  // ---------------------------------------------

  if (scholarship.requiresManualVerification === true) {
    warnings.push(
      scholarship.verificationReason ||
        "Important scheme-specific eligibility conditions require official verification.",
    );
  }

  // ---------------------------------------------
  // CATEGORY
  // ---------------------------------------------

  if (
    Array.isArray(scholarship.socialCategories) &&
    scholarship.socialCategories.length > 0
  ) {
    totalChecks++;

    if (matchesArray(scholarship.socialCategories, profile.category)) {
      score++;

      reasons.push(`Category ${profile.category} matches.`);
    } else {
      failedConditions.push(`Category ${profile.category} is not eligible.`);
    }
  }

  // ---------------------------------------------
  // STATE
  // ---------------------------------------------

  if (Array.isArray(scholarship.states) && scholarship.states.length > 0) {
    totalChecks++;

    if (matchesState(scholarship.states, profile.state)) {
      score++;

      reasons.push("Your state is compatible.");
    } else {
      failedConditions.push("Your state is not covered.");
    }
  }

  // ---------------------------------------------
  // EDUCATION
  // ---------------------------------------------

  if (
    Array.isArray(scholarship.educationLevels) &&
    scholarship.educationLevels.length > 0
  ) {
    totalChecks++;

    if (matchesEducation(scholarship.educationLevels, profile.educationLevel)) {
      score++;

      reasons.push("Your education level matches.");
    } else {
      failedConditions.push("Your education level does not match.");
    }
  }

  // ---------------------------------------------
  // COURSE
  // ---------------------------------------------

  if (Array.isArray(scholarship.courses) && scholarship.courses.length > 0) {
    totalChecks++;

    if (matchesCourse(profile.course, scholarship.courses)) {
      score++;

      reasons.push("Your course is compatible.");
    } else {
      failedConditions.push("Your course is not listed.");
    }
  }

  // ---------------------------------------------
  // INCOME
  // ---------------------------------------------

  if (
    scholarship.incomeLimit !== null &&
    scholarship.incomeLimit !== undefined
  ) {
    totalChecks++;

    const income = Number(profile.familyIncome);

    const limit = Number(scholarship.incomeLimit);

    if (Number.isFinite(income) && Number.isFinite(limit) && income <= limit) {
      score++;

      reasons.push("Your family income is within the listed limit.");
    } else {
      failedConditions.push(
        "Your family income exceeds the listed limit or is missing.",
      );
    }
  }

  // ---------------------------------------------
  // PERCENTAGE
  // ---------------------------------------------

  if (
    scholarship.minimumPercentage !== null &&
    scholarship.minimumPercentage !== undefined
  ) {
    totalChecks++;

    const percentage = Number(profile.boardPercentage);

    const minimum = Number(scholarship.minimumPercentage);

    if (Number.isFinite(percentage) && percentage >= minimum) {
      score++;

      reasons.push("Your academic percentage meets the minimum.");
    } else {
      failedConditions.push(
        "Your academic percentage does not meet the minimum.",
      );
    }
  }

  // ---------------------------------------------
  // NCL
  // ---------------------------------------------

  if (scholarship.requiresNcl === true) {
    totalChecks++;

    if (profile.ncl === true) {
      score++;

      reasons.push("NCL requirement matches.");
    } else {
      failedConditions.push("NCL status is required.");
    }
  }

  // ---------------------------------------------
  // CASTE CERTIFICATE
  // ---------------------------------------------

  if (scholarship.requiresCasteCertificate === true) {
    totalChecks++;

    if (profile.casteCertificate === true) {
      score++;

      reasons.push("Required caste certificate is available.");
    } else {
      failedConditions.push("Required caste certificate is missing.");
    }
  }

  // ---------------------------------------------
  // BPL
  // ---------------------------------------------

  if (scholarship.requiresBpl === true) {
    totalChecks++;

    if (profile.bpl === true) {
      score++;

      reasons.push("BPL requirement matches.");
    } else {
      failedConditions.push("BPL status is required.");
    }
  }

  // ---------------------------------------------
  // DISABILITY
  // ---------------------------------------------

  if (scholarship.requiresDisability === true) {
    totalChecks++;

    if (profile.disability === true) {
      score++;

      reasons.push("Disability requirement matches.");
    } else {
      failedConditions.push("Disability status is required.");
    }
  }

  // ---------------------------------------------
  // GENDER
  // ---------------------------------------------

  if (
    Array.isArray(scholarship.genderEligibility) &&
    scholarship.genderEligibility.length > 0
  ) {
    totalChecks++;

    if (matchesArray(scholarship.genderEligibility, profile.gender)) {
      score++;

      reasons.push("Gender eligibility matches.");
    } else {
      failedConditions.push("Gender eligibility does not match.");
    }
  }

  // ---------------------------------------------
  // FINAL RESULT
  // ---------------------------------------------

  if (failedConditions.length > 0) {
    return {
      eligible: false,
      status: "not_eligible",
      score,
      totalChecks,
      matchPercentage:
        totalChecks > 0 ? Math.round((score / totalChecks) * 100) : 0,
      reasons,
      warnings,
      failedConditions,
    };
  }

  if (warnings.length > 0) {
    return {
      eligible: false,
      status: "needs_verification",
      score,
      totalChecks,
      matchPercentage:
        totalChecks > 0 ? Math.round((score / totalChecks) * 100) : 0,
      reasons,
      warnings,
      failedConditions,
    };
  }

  return {
    eligible: true,
    status: "strong_match",
    score,
    totalChecks,
    matchPercentage:
      totalChecks > 0 ? Math.round((score / totalChecks) * 100) : 100,
    reasons,
    warnings,
    failedConditions,
  };
}

export function rankScholarships(scholarships, profile) {
  return scholarships
    .map((scholarship) => ({
      scholarship,
      match: evaluateScholarship(profile, scholarship),
    }))
    .sort((a, b) => {
      const order = {
        strong_match: 0,
        needs_verification: 1,
        not_eligible: 2,
      };

      const aOrder = order[a.match.status] ?? 9;

      const bOrder = order[b.match.status] ?? 9;

      if (aOrder !== bOrder) {
        return aOrder - bOrder;
      }

      return b.match.matchPercentage - a.match.matchPercentage;
    });
}
