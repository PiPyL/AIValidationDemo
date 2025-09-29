export const VALIDATION_MESSAGES = {
  C1: ":attributeを必ず入力してください。",
  C2: ":attributeを必ず選択してください。",
  C3: ":attributeには255文字以下の文字例を入力してください。",
  C4: "有効な:attributeを必ず入力してください。",
  C5: ":attributeには20,000文字以下の文字列を入力してください。",
  C6: "ご指定の:attributeはすでに登録されています。",
  C7: "メールアドレスが存在しません。",
  C8: "新しいメールアドレスは現在のものと同じです。別のメールアドレスを入力してください。",
  C9: "入力されたメールアドレスまたはパスワードが正しくありません。",
  C10: "パスワードは、半角英数字と記号を含む8～20文字で入力してください。",
  C11: "パスワードとパスワード確認が一致していません。",
  C12: "パスワードが正しくありません。",
  C13: ":attributeは10〜11桁で入力してください。",
  C14: ":attributeは.pdf形式のファイルをアップロードしてください。",
  C15: ":attributeは5MB以下のファイルをアップロードしてください。",
  C16: ":attributeには:max以下の数値を入力してください。",
  C17: ":attributeには:min以上の数値を入力してください。",
  C18: ":attributeには数字を入力してください。",
  C19: ":attributeは10桁で入力してください。",
  C20: ":attributeの日数は整数で入力してください。",
  C21: ":attributeには:min文字以上の文字列を入力してください。",
  C22: ":attributeの値が正しくありません。",
  C23: ":attribute はカタカナで入力してください。",
  C24: ":attributeは今日以前の日付を選択してください。",
  C25: ":attributeは今日以降の日付を入力してください。",
  C26: ":attributeは0より大きい値を入力してください。",
  C29: ":attributeは開催日より前でなければなりません。",
  C30: "公開ステータスの場合は公開日時を入力してください。",
  C31: "配信終了日時を設定する場合は配信開始日時も入力してください。",
  C32: ":attributeはアップロードできるのは画像ファイルのみです。",
  C33: "メールアドレスの形式が正しくありません。",
  C36: ":attributeには同意してください。",
  C38: "総数は市内と市外の合計と一致する必要があります。",
  C39: "在勤・在学の人数は市内の人数以下である必要があります。",
  C40: "年齢は生年月日と一致する必要があります。",
  C41: ":attributeの形式が正しくありません。",
  C44: "無効な:attributeです。",
  C45: ":attributeは:relatedField以下で入力してください。",
  no_fullwidth: ":attributeは全角文字は使用できません。",
  events: {
    date_format: ":attributeはYYYY/MM/DD形式で入力してください。",
    time_format: ":attributeはHH:mm形式で入力してください。",
    datetime_format: ":attributeはYYYY/MM/DD HH:mm:00形式で入力してください。",
  },
  C53: ":attributeは7桁で入力してください。",
  C59: ":attributeには1000文字以下の文字例を入力してください。",
  C28: ":attributeは申込開始日より後でなければなりません。",
  C42: ":attributeは5ファイルまでアップロードできます。",
} as const;

export type ValidationMessageKey = keyof typeof VALIDATION_MESSAGES;

export type EventValidationMessageKey = keyof typeof VALIDATION_MESSAGES.events;

// Event form validation types
export interface EventFormData {
  organizer: string;
  organizerGroup?: string;
  title: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  fee: string;
  capacity: string;
  participants: string;
  contactType: "phone" | "email";
  contact: string;
  applicationType: "required" | "optional";
  applicationDetail: string;
  registrationStartDate: string;
  registrationEndDate: string;
  memo: string;
  description: string;
  bannerImage?: FileList;
  eventPhotos?: FileList;
}

export interface ValidationError {
  field: keyof EventFormData;
  message: string;
}

// Validation utility functions
export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateMaxLength = (
  value: string,
  maxLength: number
): boolean => {
  return value.length <= maxLength;
};

export const validateMinNumber = (value: string, min: number): boolean => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min;
};

export const validateMaxNumber = (value: string, max: number): boolean => {
  const num = parseFloat(value);
  return !isNaN(num) && num <= max;
};

export const validateInteger = (value: string): boolean => {
  return /^\d+$/.test(value);
};

export const validatePhoneNumber = (value: string): boolean => {
  const digitsOnly = value.replace(/\D/g, "");
  return digitsOnly.length >= 10 && digitsOnly.length <= 11;
};

export const validateEmail = (value: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
};

export const validateDateAfter = (date1: string, date2: string): boolean => {
  return new Date(date1) > new Date(date2);
};

export const validateDateNotBeforeToday = (date: string): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const inputDate = new Date(date);
  inputDate.setHours(0, 0, 0, 0);
  return inputDate >= today;
};

export const validateFileType = (
  file: File,
  allowedTypes: string[]
): boolean => {
  return allowedTypes.some((type) => file.type.includes(type));
};

export const validateFileSize = (file: File, maxSizeMB: number): boolean => {
  return file.size <= maxSizeMB * 1024 * 1024;
};

export const getFieldDisplayName = (field: keyof EventFormData): string => {
  const fieldNames: Record<keyof EventFormData, string> = {
    organizer: "イベント主催団体",
    organizerGroup: "イベント主催団体（その他）",
    title: "タイトル",
    eventDate: "開催日",
    startTime: "時間",
    endTime: "時間",
    venue: "開催場所",
    fee: "費用",
    capacity: "定員",
    participants: "対象者など",
    contactType: "お問い合わせ方法",
    contact: "お問い合わせ先",
    applicationType: "申込方法",
    applicationDetail: "申込方法",
    registrationStartDate: "申込開始日",
    registrationEndDate: "申込終了日",
    memo: "ひとこと説明",
    description: "詳細説明",
    bannerImage: "イベントバナー",
    eventPhotos: "画像",
  };
  return fieldNames[field] || field;
};

// Main validation function
export const validateEventForm = (
  formData: EventFormData
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Helper function to replace :attribute placeholder
  const getMessage = (
    key: ValidationMessageKey,
    field: keyof EventFormData
  ): string => {
    const fieldName = getFieldDisplayName(field);
    return VALIDATION_MESSAGES[key].replace(":attribute", fieldName);
  };

  // Organization validation
  if (!validateRequired(formData.organizer)) {
    errors.push({ field: "organizer", message: getMessage("C2", "organizer") });
  }

  // Title validation
  if (!validateRequired(formData.title)) {
    errors.push({ field: "title", message: getMessage("C1", "title") });
  } else if (!validateMaxLength(formData.title, 255)) {
    errors.push({ field: "title", message: getMessage("C3", "title") });
  }

  // Event date validation
  if (!validateRequired(formData.eventDate)) {
    errors.push({ field: "eventDate", message: getMessage("C2", "eventDate") });
  } else if (!validateDateNotBeforeToday(formData.eventDate)) {
    errors.push({
      field: "eventDate",
      message: getMessage("C25", "eventDate"),
    });
  }

  // Start time validation
  if (!validateRequired(formData.startTime)) {
    errors.push({ field: "startTime", message: getMessage("C2", "startTime") });
  }

  // Venue validation
  if (!validateRequired(formData.venue)) {
    errors.push({ field: "venue", message: getMessage("C2", "venue") });
  }

  // Fee validation
  if (!validateRequired(formData.fee)) {
    errors.push({ field: "fee", message: getMessage("C1", "fee") });
  } else {
    const feeNum = parseFloat(formData.fee);
    if (isNaN(feeNum) || feeNum < 0) {
      errors.push({ field: "fee", message: getMessage("C26", "fee") });
    } else if (feeNum > Number.MAX_SAFE_INTEGER) {
      errors.push({
        field: "fee",
        message: getMessage("C16", "fee").replace(":max", "999999999999999999"),
      });
    }
    // Block decimal and alphabet input (frontend validation - prevent input)
  }

  // Capacity validation (optional field)
  if (formData.capacity) {
    const capacityNum = parseFloat(formData.capacity);
    if (isNaN(capacityNum) || capacityNum <= 0) {
      errors.push({
        field: "capacity",
        message: getMessage("C26", "capacity"),
      });
    } else if (capacityNum > Number.MAX_SAFE_INTEGER) {
      errors.push({
        field: "capacity",
        message: getMessage("C16", "capacity").replace(
          ":max",
          "999999999999999999"
        ),
      });
    }
    // Block decimal and alphabet input (frontend validation)
  }

  // Participants validation
  if (!validateRequired(formData.participants)) {
    errors.push({
      field: "participants",
      message: getMessage("C1", "participants"),
    });
  } else if (!validateMaxLength(formData.participants, 255)) {
    errors.push({
      field: "participants",
      message: getMessage("C3", "participants"),
    });
  }

  // Contact validation
  if (!validateRequired(formData.contact)) {
    errors.push({ field: "contact", message: getMessage("C1", "contact") });
  } else if (formData.contactType === "phone") {
    if (!validatePhoneNumber(formData.contact)) {
      errors.push({ field: "contact", message: getMessage("C13", "contact") });
    }
    // Block alphabet input (frontend validation)
  } else if (formData.contactType === "email") {
    if (!validateEmail(formData.contact)) {
      errors.push({ field: "contact", message: getMessage("C4", "contact") });
    } else if (!validateMaxLength(formData.contact, 255)) {
      errors.push({ field: "contact", message: getMessage("C3", "contact") });
    }
  }

  // Registration dates validation
  if (!validateRequired(formData.registrationStartDate)) {
    errors.push({
      field: "registrationStartDate",
      message: getMessage("C2", "registrationStartDate"),
    });
  } else if (
    formData.eventDate &&
    !validateDateAfter(formData.registrationStartDate, formData.eventDate)
  ) {
    errors.push({
      field: "registrationStartDate",
      message: getMessage("C29", "registrationStartDate"),
    });
  }

  if (!validateRequired(formData.registrationEndDate)) {
    errors.push({
      field: "registrationEndDate",
      message: getMessage("C2", "registrationEndDate"),
    });
  } else if (
    formData.registrationStartDate &&
    !validateDateAfter(
      formData.registrationEndDate,
      formData.registrationStartDate
    )
  ) {
    errors.push({
      field: "registrationEndDate",
      message: VALIDATION_MESSAGES.C28.replace(
        ":attribute",
        getFieldDisplayName("registrationEndDate")
      ),
    });
  }

  // Memo validation
  if (!validateRequired(formData.memo)) {
    errors.push({ field: "memo", message: getMessage("C1", "memo") });
  } else if (!validateMaxLength(formData.memo, 255)) {
    errors.push({ field: "memo", message: getMessage("C3", "memo") });
  }

  // Description validation
  if (!validateRequired(formData.description)) {
    errors.push({
      field: "description",
      message: getMessage("C1", "description"),
    });
  } else if (!validateMaxLength(formData.description, 20000)) {
    errors.push({
      field: "description",
      message: getMessage("C5", "description"),
    });
  }

  // Banner image validation
  if (formData.bannerImage && formData.bannerImage.length > 0) {
    const file = formData.bannerImage[0];
    if (!validateFileType(file, ["image/"])) {
      errors.push({
        field: "bannerImage",
        message: getMessage("C32", "bannerImage"),
      });
    } else if (!validateFileSize(file, 5)) {
      errors.push({
        field: "bannerImage",
        message: VALIDATION_MESSAGES.C15.replace(
          ":attribute",
          getFieldDisplayName("bannerImage")
        ),
      });
    }
  }

  // Event photos validation
  if (formData.eventPhotos && formData.eventPhotos.length > 0) {
    if (formData.eventPhotos.length > 5) {
      errors.push({
        field: "eventPhotos",
        message: VALIDATION_MESSAGES.C42.replace(
          ":attribute",
          getFieldDisplayName("eventPhotos")
        ),
      });
    }
    Array.from(formData.eventPhotos).forEach((file) => {
      if (!validateFileType(file, ["image/"])) {
        errors.push({
          field: "eventPhotos",
          message: getMessage("C32", "eventPhotos"),
        });
      } else if (!validateFileSize(file, 5)) {
        errors.push({
          field: "eventPhotos",
          message: VALIDATION_MESSAGES.C15.replace(
            ":attribute",
            getFieldDisplayName("eventPhotos")
          ),
        });
      }
    });
  }

  return errors;
};
