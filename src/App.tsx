import "./App.css";
import { useState, useRef } from "react";
import {
  EventFormData,
  ValidationError,
  validateEventForm,
} from "./constants/validation";

function App() {
  const [formData, setFormData] = useState<EventFormData>({
    organizer: "",
    organizerGroup: "",
    title: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    venue: "",
    fee: "",
    capacity: "",
    participants: "",
    contactType: "phone",
    contact: "",
    applicationType: "required",
    applicationDetail: "",
    registrationStartDate: "",
    registrationEndDate: "",
    memo: "",
    description: "",
  });

  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Refs for file inputs
  const bannerImageRef = useRef<HTMLInputElement>(null);
  const eventPhotosRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (field: keyof EventFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error for this field when user starts typing
    if (isSubmitted) {
      setErrors((prev) => prev.filter((error) => error.field !== field));
    }
  };

  const handleFileChange = (
    field: keyof EventFormData,
    files: FileList | null
  ) => {
    setFormData((prev) => ({ ...prev, [field]: files }));

    // Clear error for this field when user selects files
    if (isSubmitted) {
      setErrors((prev) => prev.filter((error) => error.field !== field));
    }
  };

  const handleRadioChange = (field: keyof EventFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error for contact field when switching contact type
    if (field === "contactType" && isSubmitted) {
      setErrors((prev) => prev.filter((error) => error.field !== "contact"));
    }
  };

  const handleNumberInput = (field: keyof EventFormData, value: string) => {
    // Block decimal and alphabet input for number fields
    if (field === "fee" || field === "capacity") {
      const numericValue = value.replace(/[^0-9]/g, "");
      handleInputChange(field, numericValue);
    } else {
      handleInputChange(field, value);
    }
  };

  const handlePhoneInput = (value: string) => {
    // Allow only numbers for phone input
    const numericValue = value.replace(/[^0-9]/g, "");
    handleInputChange("contact", numericValue);
  };

  const validateForm = (): boolean => {
    const validationErrors = validateEventForm(formData);
    setErrors(validationErrors);
    setIsSubmitted(true);
    return validationErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent, type: "save" | "approve") => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission
      console.log("Form is valid, submitting...", { type, formData });
      alert(`${type === "save" ? "保存" : "承認申請"}が完了しました。`);
    }
  };

  const getFieldError = (field: keyof EventFormData): string | undefined => {
    return errors.find((error) => error.field === field)?.message;
  };

  return (
    <div className="page">
      <main className="event-page" aria-label="新規イベント作成フォーム">
        <header className="page-header">
          <div className="page-header__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <rect x="3" y="4" width="18" height="17" rx="3" ry="3" />
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <path d="M3 9h18" />
              <circle cx="12" cy="14" r="3" />
              <path d="M12 12v2l1.5 1.5" />
            </svg>
          </div>
          <div>
            <p className="page-header__lead">イベント新規登録</p>
            <h1 className="page-header__title">新しいイベントを作成します。</h1>
            <p className="page-header__description">
              以下の必須項目をご入力のうえ、保存または承認申請を実行してください。
            </p>
          </div>
        </header>

        <section className="card" aria-labelledby="basic-info-heading">
          <div className="section-heading">
            <h2 id="basic-info-heading" className="section-title">
              イベント基本情報入力欄
            </h2>
            <p className="section-caption">
              必須項目には<span className="required">（必須）</span>
              の表示があります。
            </p>
          </div>

          <form
            className="event-form"
            autoComplete="off"
            onSubmit={(e) => handleSubmit(e, "approve")}
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="organizer">
                  イベント主催者<span className="required">（必須）</span>
                </label>
                <input
                  id="organizer"
                  type="text"
                  placeholder="例：三重市教育委員会"
                  value={formData.organizer}
                  onChange={(e) =>
                    handleInputChange("organizer", e.target.value)
                  }
                  className={getFieldError("organizer") ? "error" : ""}
                />
                {getFieldError("organizer") && (
                  <div className="error-message" role="alert">
                    {getFieldError("organizer")}
                  </div>
                )}
              </div>
              <div className="form-field">
                <label htmlFor="organizer-group">
                  イベント主催団体（その他）
                </label>
                <input
                  id="organizer-group"
                  type="text"
                  placeholder="例：生涯学習課"
                  value={formData.organizerGroup}
                  onChange={(e) =>
                    handleInputChange("organizerGroup", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field form-field--full">
                <label htmlFor="title">
                  タイトル<span className="required">（必須）</span>
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="例：親子で楽しむ科学実験教室"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className={getFieldError("title") ? "error" : ""}
                />
                {getFieldError("title") && (
                  <div className="error-message" role="alert">
                    {getFieldError("title")}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row form-row--split">
              <div className="form-field">
                <label htmlFor="date">
                  開催日<span className="required">（必須）</span>
                </label>
                <div className="input-with-icon">
                  <input
                    id="date"
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) =>
                      handleInputChange("eventDate", e.target.value)
                    }
                    className={getFieldError("eventDate") ? "error" : ""}
                  />
                  <span className="input-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" focusable="false">
                      <rect
                        x="2.5"
                        y="4"
                        width="15"
                        height="13"
                        rx="2"
                        ry="2"
                      />
                      <path d="M6 1.5v3" />
                      <path d="M14 1.5v3" />
                      <path d="M2.5 7h15" />
                    </svg>
                  </span>
                </div>
                {getFieldError("eventDate") && (
                  <div className="error-message" role="alert">
                    {getFieldError("eventDate")}
                  </div>
                )}
              </div>
              <div className="form-field">
                <label>
                  時間<span className="required">（必須）</span>
                </label>
                <div className="time-range">
                  <div className="input-with-icon">
                    <input
                      type="time"
                      value={formData.startTime}
                      onChange={(e) =>
                        handleInputChange("startTime", e.target.value)
                      }
                      className={getFieldError("startTime") ? "error" : ""}
                    />
                    <span className="input-icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20" focusable="false">
                        <circle cx="10" cy="10" r="7" />
                        <path d="M10 6v4l2.5 2" />
                      </svg>
                    </span>
                  </div>
                  <span className="time-range__separator">〜</span>
                  <div className="input-with-icon">
                    <input
                      type="time"
                      value={formData.endTime}
                      onChange={(e) =>
                        handleInputChange("endTime", e.target.value)
                      }
                    />
                    <span className="input-icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20" focusable="false">
                        <circle cx="10" cy="10" r="7" />
                        <path d="M10 6v4l2.5 2" />
                      </svg>
                    </span>
                  </div>
                </div>
                {getFieldError("startTime") && (
                  <div className="error-message" role="alert">
                    {getFieldError("startTime")}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="venue">
                  開催場所<span className="required">（必須）</span>
                </label>
                <input
                  id="venue"
                  type="text"
                  placeholder="例：三重市市民センター"
                  value={formData.venue}
                  onChange={(e) => handleInputChange("venue", e.target.value)}
                  className={getFieldError("venue") ? "error" : ""}
                />
                {getFieldError("venue") && (
                  <div className="error-message" role="alert">
                    {getFieldError("venue")}
                  </div>
                )}
              </div>
              <div className="form-field">
                <label htmlFor="cost">
                  費用<span className="required">（必須）</span>
                </label>
                <input
                  id="cost"
                  type="text"
                  placeholder="例：無料、1,000円"
                  value={formData.fee}
                  onChange={(e) => handleNumberInput("fee", e.target.value)}
                  className={getFieldError("fee") ? "error" : ""}
                />
                {getFieldError("fee") && (
                  <div className="error-message" role="alert">
                    {getFieldError("fee")}
                  </div>
                )}
              </div>
              <div className="form-field">
                <label htmlFor="capacity">定員</label>
                <input
                  id="capacity"
                  type="text"
                  placeholder="例：30名"
                  value={formData.capacity}
                  onChange={(e) =>
                    handleNumberInput("capacity", e.target.value)
                  }
                  className={getFieldError("capacity") ? "error" : ""}
                />
                {getFieldError("capacity") && (
                  <div className="error-message" role="alert">
                    {getFieldError("capacity")}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field form-field--full">
                <label htmlFor="target">
                  対象など<span className="required">（必須）</span>
                </label>
                <input
                  id="target"
                  type="text"
                  placeholder="例：子どもたち、小学生向け、一般公開"
                  value={formData.participants}
                  onChange={(e) =>
                    handleInputChange("participants", e.target.value)
                  }
                  className={getFieldError("participants") ? "error" : ""}
                />
                {getFieldError("participants") && (
                  <div className="error-message" role="alert">
                    {getFieldError("participants")}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field form-field--full">
                <label htmlFor="contact">
                  お問い合わせ先<span className="required">（必須）</span>
                </label>
                <div className="contact-method">
                  <div
                    className="radio-group"
                    role="radiogroup"
                    aria-label="お問い合わせ方法"
                  >
                    <label className="radio">
                      <input
                        type="radio"
                        name="contactType"
                        checked={formData.contactType === "phone"}
                        onChange={() =>
                          handleRadioChange("contactType", "phone")
                        }
                      />
                      <span>電話番号</span>
                    </label>
                    <label className="radio">
                      <input
                        type="radio"
                        name="contactType"
                        checked={formData.contactType === "email"}
                        onChange={() =>
                          handleRadioChange("contactType", "email")
                        }
                      />
                      <span>メールアドレス</span>
                    </label>
                  </div>
                  <input
                    id="contact"
                    type="text"
                    className={`contact-input ${
                      getFieldError("contact") ? "error" : ""
                    }`}
                    placeholder={
                      formData.contactType === "phone"
                        ? "電話番号を入力してください"
                        : "メールアドレスを入力してください"
                    }
                    value={formData.contact}
                    onChange={(e) => {
                      if (formData.contactType === "phone") {
                        handlePhoneInput(e.target.value);
                      } else {
                        handleInputChange("contact", e.target.value);
                      }
                    }}
                  />
                  {getFieldError("contact") && (
                    <div className="error-message" role="alert">
                      {getFieldError("contact")}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field form-field--full">
                <label htmlFor="application">
                  申込方法<span className="required">（必須）</span>
                </label>
                <div className="application-method">
                  <div
                    className="radio-group"
                    role="radiogroup"
                    aria-label="申込方法"
                  >
                    <label className="radio">
                      <input
                        type="radio"
                        name="application"
                        checked={formData.applicationType === "required"}
                        onChange={() =>
                          handleRadioChange("applicationType", "required")
                        }
                      />
                      <span>事前申し込み有り</span>
                    </label>
                    <label className="radio">
                      <input
                        type="radio"
                        name="application"
                        checked={formData.applicationType === "optional"}
                        onChange={() =>
                          handleRadioChange("applicationType", "optional")
                        }
                      />
                      <span>事前申し込み無</span>
                    </label>
                  </div>
                  <input
                    id="application"
                    type="text"
                    placeholder="例：お問い合わせ先に同じ"
                    value={formData.applicationDetail}
                    onChange={(e) =>
                      handleInputChange("applicationDetail", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>

            <div className="form-row form-row--dates">
              <div className="form-field">
                <label htmlFor="apply-start">申込期間</label>
                <div className="date-pair">
                  <div className="date-field">
                    <span className="date-field__label">
                      開始日：申込開始日
                    </span>
                    <div className="input-with-icon">
                      <input
                        id="apply-start"
                        type="date"
                        value={formData.registrationStartDate}
                        onChange={(e) =>
                          handleInputChange(
                            "registrationStartDate",
                            e.target.value
                          )
                        }
                        className={
                          getFieldError("registrationStartDate") ? "error" : ""
                        }
                      />
                      <span className="input-icon" aria-hidden="true">
                        <svg viewBox="0 0 20 20" focusable="false">
                          <rect
                            x="2.5"
                            y="4"
                            width="15"
                            height="13"
                            rx="2"
                            ry="2"
                          />
                          <path d="M6 1.5v3" />
                          <path d="M14 1.5v3" />
                          <path d="M2.5 7h15" />
                        </svg>
                      </span>
                    </div>
                    {getFieldError("registrationStartDate") && (
                      <div className="error-message" role="alert">
                        {getFieldError("registrationStartDate")}
                      </div>
                    )}
                  </div>
                  <div className="date-field">
                    <span className="date-field__label">
                      終了日：申込終了日
                    </span>
                    <div className="input-with-icon">
                      <input
                        type="date"
                        value={formData.registrationEndDate}
                        onChange={(e) =>
                          handleInputChange(
                            "registrationEndDate",
                            e.target.value
                          )
                        }
                        className={
                          getFieldError("registrationEndDate") ? "error" : ""
                        }
                      />
                      <span className="input-icon" aria-hidden="true">
                        <svg viewBox="0 0 20 20" focusable="false">
                          <rect
                            x="2.5"
                            y="4"
                            width="15"
                            height="13"
                            rx="2"
                            ry="2"
                          />
                          <path d="M6 1.5v3" />
                          <path d="M14 1.5v3" />
                          <path d="M2.5 7h15" />
                        </svg>
                      </span>
                    </div>
                    {getFieldError("registrationEndDate") && (
                      <div className="error-message" role="alert">
                        {getFieldError("registrationEndDate")}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </form>
        </section>

        <section className="card" aria-labelledby="detail-heading">
          <div className="section-heading">
            <h2 id="detail-heading" className="section-title">
              イベント詳細説明
            </h2>
          </div>
          <div className="rich-text">
            <div
              className="rich-text__toolbar"
              role="toolbar"
              aria-label="テキスト編集"
            >
              <label className="toolbar-select">
                <span className="sr-only">フォントサイズ</span>
                <select defaultValue="12pt">
                  <option value="10pt">10pt</option>
                  <option value="12pt">12pt</option>
                  <option value="14pt">14pt</option>
                  <option value="16pt">16pt</option>
                </select>
              </label>
              <label className="toolbar-select">
                <span className="sr-only">フォントファミリー</span>
                <select defaultValue="system">
                  <option value="system">システムフォント</option>
                  <option value="gothic">ゴシック体</option>
                  <option value="mincho">明朝体</option>
                </select>
              </label>
              <div className="toolbar-buttons">
                <button type="button" aria-label="太字">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M6 4h5.5a2.5 2.5 0 0 1 0 5H6z" />
                    <path d="M6 9h6a2.5 2.5 0 0 1 0 5H6z" />
                  </svg>
                </button>
                <button type="button" aria-label="斜体">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M8 4h8" />
                    <path d="M4 16h8" />
                    <path d="M12 4l-4 12" />
                  </svg>
                </button>
                <button type="button" aria-label="下線">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M6 4v5a4 4 0 1 0 8 0V4" />
                    <path d="M5 16h10" />
                  </svg>
                </button>
                <button type="button" aria-label="箇条書き">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <circle cx="5" cy="6" r="1.2" />
                    <circle cx="5" cy="10" r="1.2" />
                    <circle cx="5" cy="14" r="1.2" />
                    <path d="M9 6h7" />
                    <path d="M9 10h7" />
                    <path d="M9 14h7" />
                  </svg>
                </button>
                <button type="button" aria-label="番号付きリスト">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M4.5 5.5h1.2V4H4V3h2.5v5H4V6h1.5z" />
                    <path d="M9 6h7" />
                    <path d="M9 10h7" />
                    <path d="M9 14h7" />
                    <path d="M4 9.5h2l-2 3h2" />
                    <path d="M4 13.5h2v2H4" />
                  </svg>
                </button>
                <button type="button" aria-label="リンク">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M7 13a3 3 0 0 0 4.24 0l1.76-1.76" />
                    <path d="M9 7a3 3 0 0 1 4.24 0l.88.88" />
                    <path d="M7.12 7.12 5.36 8.88a3 3 0 0 0 4.24 4.24" />
                  </svg>
                </button>
                <button type="button" aria-label="画像／ファイル挿入">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <rect x="3" y="4" width="14" height="12" rx="2" ry="2" />
                    <path d="M6 11l2.5-3 2.5 3 2-2 2 3" />
                    <circle cx="7.5" cy="7.5" r="1.2" />
                  </svg>
                </button>
                <button type="button" aria-label="元に戻す">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M8 6 4 10l4 4" />
                    <path d="M4 10h7a4 4 0 1 1 0 8h-2" />
                  </svg>
                </button>
                <button type="button" aria-label="やり直す">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M12 6 16 10l-4 4" />
                    <path d="M16 10H9a4 4 0 1 0 0 8h2" />
                  </svg>
                </button>
                <button type="button" aria-label="コード">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <path d="M7 6 3 10l4 4" />
                    <path d="M13 6l4 4-4 4" />
                    <path d="M11 4 9 16" />
                  </svg>
                </button>
                <button type="button" aria-label="絵文字">
                  <svg viewBox="0 0 20 20" focusable="false">
                    <circle cx="10" cy="10" r="7" />
                    <circle cx="7" cy="9" r="1" />
                    <circle cx="13" cy="9" r="1" />
                    <path d="M7 13a3 3 0 0 0 6 0" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="form-row">
              <div className="form-field form-field--full">
                <label htmlFor="memo">
                  ひとこと説明<span className="required">（必須）</span>
                </label>
                <input
                  id="memo"
                  type="text"
                  placeholder="イベントの簡単な説明を入力してください"
                  value={formData.memo}
                  onChange={(e) => handleInputChange("memo", e.target.value)}
                  className={getFieldError("memo") ? "error" : ""}
                />
                {getFieldError("memo") && (
                  <div className="error-message" role="alert">
                    {getFieldError("memo")}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field form-field--full">
                <label htmlFor="description">
                  詳細説明<span className="required">（必須）</span>
                </label>
                <textarea
                  id="description"
                  placeholder="イベントの詳細情報を入力してください"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  className={getFieldError("description") ? "error" : ""}
                />
                {getFieldError("description") && (
                  <div className="error-message" role="alert">
                    {getFieldError("description")}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="card" aria-labelledby="image-heading">
          <div className="section-heading">
            <h2 id="image-heading" className="section-title">
              画像<span className="required">（必須）</span>
            </h2>
          </div>
          <div className="image-upload">
            <input
              ref={bannerImageRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => handleFileChange("bannerImage", e.target.files)}
            />
            <button
              type="button"
              className="upload-dropzone"
              aria-label="画像を追加"
              onClick={() => bannerImageRef.current?.click()}
            >
              <span className="upload-plus">＋</span>
              <span className="upload-text">画像を追加</span>
            </button>
            {formData.bannerImage && formData.bannerImage.length > 0 && (
              <div className="uploaded-file">
                <span>{formData.bannerImage[0].name}</span>
              </div>
            )}
            {getFieldError("bannerImage") && (
              <div className="error-message" role="alert">
                {getFieldError("bannerImage")}
              </div>
            )}

            <input
              ref={eventPhotosRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: "none" }}
              onChange={(e) => handleFileChange("eventPhotos", e.target.files)}
            />
            <button
              type="button"
              className="upload-dropzone"
              aria-label="追加画像を追加"
              onClick={() => eventPhotosRef.current?.click()}
            >
              <span className="upload-plus">＋</span>
              <span className="upload-text">追加画像を追加</span>
            </button>
            {formData.eventPhotos && formData.eventPhotos.length > 0 && (
              <div className="uploaded-files">
                {Array.from(formData.eventPhotos).map((file, index) => (
                  <div key={index} className="uploaded-file">
                    <span>{file.name}</span>
                  </div>
                ))}
              </div>
            )}
            {getFieldError("eventPhotos") && (
              <div className="error-message" role="alert">
                {getFieldError("eventPhotos")}
              </div>
            )}

            <p className="upload-note">
              ファイル：JPEG, PNG形式（1枚当り最大5MB、最大5ファイルまで）
            </p>
          </div>
        </section>

        <div className="form-actions">
          <button
            type="button"
            className="secondary"
            onClick={(e) => handleSubmit(e, "save")}
          >
            保存
          </button>
          <button type="submit" className="primary">
            <span>承認申請</span>
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M3 4l14 6-14 6 4-6z" />
              <path d="M11 10H7" />
            </svg>
          </button>
        </div>

        <footer className="page-footer">
          ©2025 三重県営学習施設予約システム All Rights Reserved.
        </footer>
      </main>
    </div>
  );
}

export default App;
