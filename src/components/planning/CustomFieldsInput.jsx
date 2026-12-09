import React, { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Camera, Mic, Video, Loader2, CheckCircle, RotateCcw, Square } from "lucide-react";
import RASelectorField from "./RASelectorField";
import {
  parseHourMeter,
  hourMeterDelta,
  hourMeterIsInvalid,
  findRAId,
  selectedMachineName,
  fetchMachineLastReading,
} from "@/lib/hourMeter";

/**
 * Renderiza os campos customizados de um template.
 * values: { [field_label]: string }
 * onChange: (newValues) => void
 */
export default function CustomFieldsInput({ fields, values, onChange, onRASelected, readOnlyRA, selectedRaData, contextValues }) {
  const fieldList = fields || [];
  const lookupValues = contextValues || values || {};
  const machineKey = selectedMachineName(fieldList, lookupValues) || "";
  const raKey = findRAId(lookupValues) || "";

  // Último horímetro final registrado para a máquina da atividade (campo ou RA)
  const { data: lastReading = null } = useQuery({
    queryKey: ["machine-last-hour-meter", machineKey, raKey],
    queryFn: () => fetchMachineLastReading(fieldList, lookupValues),
    enabled: !!machineKey || !!raKey,
  });

  // Preenche o horímetro inicial com o último valor final registrado da máquina
  useEffect(() => {
    const reading = Number(lastReading);
    if (lastReading === null || lastReading === undefined || !Number.isFinite(reading)) return;
    const hmFields = fieldList.filter((f) => f.field_type === "hour_meter");
    if (hmFields.length === 0) return;
    const next = { ...(values || {}) };
    let changed = false;
    hmFields.forEach((f) => {
      const { start, end } = parseHourMeter(next[f.field_label]);
      if (String(start).trim() !== "") return;
      const e = parseFloat(end);
      next[f.field_label] = JSON.stringify({
        start: String(reading),
        end,
        delta: !isNaN(e) && e >= reading ? (e - reading).toFixed(1) : "",
      });
      changed = true;
    });
    if (changed) onChange(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [machineKey, raKey, lastReading]);

  if (fieldList.length === 0) return null;

  const handleChange = (label, value) => {
    onChange({ ...values, [label]: value });
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-foreground">Detalhes da Atividade</p>
      {fieldList.map((field) => (
        <FieldInput
          key={field.id}
          field={field}
          value={values[field.field_label] || ""}
          onChange={(val) => handleChange(field.field_label, val)}
          onRASelected={onRASelected}
          readOnlyRA={readOnlyRA}
          selectedRaData={selectedRaData}
        />
      ))}
    </div>
  );
}

function FieldInput({ field, value, onChange, onRASelected, readOnlyRA, selectedRaData }) {
  const label = (
    <label className="text-xs font-medium text-muted-foreground mb-1 block">
      {field.field_label}
      {field.is_required && <span className="text-destructive ml-1">*</span>}
    </label>
  );

  if (field.field_type === "textarea") {
    return (
      <div>
        {label}
        <TextareaWithAudio value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "photo") {
    return (
      <div>
        {label}
        <PhotoField value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "audio") {
    return (
      <div>
        {label}
        <AudioRecorderField value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "video") {
    return (
      <div>
        {label}
        <MediaField type="video" value={value} onChange={onChange} accept="video/*" />
      </div>
    );
  }

  if (field.field_type === "select_list") {
    return (
      <div>
        {label}
        <SelectListField field={field} value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "multiple_choice") {
    return (
      <div>
        {label}
        <MultipleChoiceField field={field} value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "hour_meter") {
    return (
      <div>
        {label}
        <HourMeterField value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "time") {
    return (
      <div>
        {label}
        <input
          type="time"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-10 rounded-xl border border-input bg-background px-3 text-sm font-semibold text-center focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
    );
  }

  if (field.field_type === "machine_selector") {
    return (
      <div>
        {label}
        <MachineSelectorField value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "implement_selector") {
    return (
      <div>
        {label}
        <ImplementSelectorField value={value} onChange={onChange} />
      </div>
    );
  }

  if (field.field_type === "ra_selector") {
    // If readOnlyRA and we have selectedRaData from parent (flat additional_details from RA label),
    // pass it as stringified value so RASelectorField can render it correctly
    const effectiveValue = (selectedRaData && !value)
      ? JSON.stringify(selectedRaData)
      : value;
    return (
      <div>
        {label}
        <RASelectorField value={effectiveValue} onChange={onChange} onRASelected={onRASelected} readOnly={readOnlyRA} />
      </div>
    );
  }

  return (
    <div>
      {label}
      <Input
        type={field.field_type === "number" ? "number" : "text"}
        inputMode={field.field_type === "number" ? "decimal" : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.field_label}
        className="h-11 rounded-xl"
      />
    </div>
  );
}

function TextareaWithAudio({ value, onChange }) {
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const file = new File([blob], "recording.webm", { type: "audio/webm" });

        try {
          setTranscribing(true);
          const response = await base44.functions.invoke("processMediaField", {
            file,
            media_type: "audio",
          });
          if (response.data?.error) throw new Error(response.data.error);
          const transcript = response.data?.description || "";
          onChange(value ? `${value}\n${transcript}` : transcript);
        } catch (err) {
          alert(`Erro ao transcrever: ${err.message}`);
        } finally {
          setTranscribing(false);
          // Limpar stream
          mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
      };

      mediaRecorderRef.current.start();
      setRecording(true);
    } catch (err) {
      alert("Não foi possível acessar o microfone. Verifique as permissões.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Digite ou use o microfone para gravar..."
        rows={4}
        className="w-full rounded-xl border border-input bg-background px-3 py-2 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
      />
      <button
        onClick={recording ? stopRecording : startRecording}
        disabled={transcribing}
        type="button"
        className="absolute right-2 bottom-2 p-2 rounded-lg transition-colors disabled:opacity-50"
        title={recording ? "Parar gravação" : "Gravar áudio"}
      >
        {transcribing ? (
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
        ) : recording ? (
          <Square className="w-4 h-4 text-red-500 fill-red-500" />
        ) : (
          <Mic className="w-4 h-4 text-muted-foreground hover:text-primary" />
        )}
      </button>
      {recording && (
        <div className="absolute left-2 bottom-3 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs text-red-500 font-medium">Gravando...</span>
        </div>
      )}
    </div>
  );
}

function AudioRecorderField({ value, onChange }) {
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const file = new File([blob], "recording.webm", { type: "audio/webm" });

        try {
          setTranscribing(true);
          const response = await base44.functions.invoke("processMediaField", {
            file,
            media_type: "audio",
          });
          if (response.data?.error) throw new Error(response.data.error);
          onChange(response.data?.description || "(Sem descrição gerada)");
        } catch (err) {
          onChange(`(Erro: ${err.message})`);
        } finally {
          setTranscribing(false);
          mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
      };

      mediaRecorderRef.current.start();
      setRecording(true);
    } catch (err) {
      alert("Não foi possível acessar o microfone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const handleReset = () => {
    onChange("");
  };

  if (transcribing) {
    return (
      <div className="w-full h-24 rounded-xl border border-border bg-muted/30 flex flex-col items-center justify-center gap-2 text-muted-foreground">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
        <span className="text-xs font-medium">Transcrevendo...</span>
      </div>
    );
  }

  if (value) {
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 space-y-2">
        <div className="flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-foreground leading-relaxed">{value}</p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Gravar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-24 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-2">
      {recording ? (
        <>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-medium text-red-500">Gravando...</span>
          </div>
          <button
            onClick={stopRecording}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <Square className="w-4 h-4 fill-white" />
            <span className="text-xs font-medium">Parar</span>
          </button>
        </>
      ) : (
        <>
          <button
            onClick={startRecording}
            className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
          >
            <Mic className="w-6 h-6" />
          </button>
          <span className="text-xs font-medium text-muted-foreground">Toque para gravar áudio</span>
        </>
      )}
    </div>
  );
}

function PhotoField({ value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef();

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onChange(file_url);
    setUploading(false);
  };

  if (value) {
    return (
      <div className="relative rounded-xl overflow-hidden border border-border">
        <img src={value} alt="Foto" className="w-full max-h-48 object-cover" />
        <button
          onClick={() => { onChange(""); if (inputRef.current) inputRef.current.value = ""; }}
          className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1 hover:bg-black/80 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <>
      <input ref={inputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="w-full h-24 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-60"
      >
        {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Camera className="w-6 h-6" />}
        <span className="text-xs font-medium">{uploading ? "Enviando..." : "Tirar foto ou escolher arquivo"}</span>
      </button>
    </>
  );
}

function MediaField({ type, value, onChange, accept }) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef();

  const isAudio = type === "audio";
  const Icon = isAudio ? Mic : Video;

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const response = await base44.functions.invoke("processMediaField", {
        file,
        media_type: type,
      });
      if (response.data?.error) throw new Error(response.data.error);
      onChange(response.data?.description || "(Sem descrição gerada)");
    } catch (err) {
      onChange(`(Erro ao processar: ${err.message || "tente novamente"})`);
    } finally {
      setUploading(false);
    }
  };

  const handleReset = () => {
    onChange("");
    if (inputRef.current) inputRef.current.value = "";
  };

  if (uploading) {
    return (
      <div className="w-full h-24 rounded-xl border border-border bg-muted/30 flex flex-col items-center justify-center gap-2 text-muted-foreground">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
        <span className="text-xs font-medium">{isAudio ? "Transcrevendo..." : "Analisando vídeo..."}</span>
      </div>
    );
  }

  if (value) {
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 space-y-2">
        <div className="flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-foreground leading-relaxed">{value}</p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Gravar novamente
        </button>
      </div>
    );
  }

  return (
    <>
      <input ref={inputRef} type="file" accept={accept} capture={isAudio ? "user" : "environment"} className="hidden" onChange={handleFile} />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="w-full h-24 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-60"
      >
        {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Icon className="w-6 h-6" />}
        <span className="text-xs font-medium">
          {uploading ? "Enviando..." : isAudio ? "Gravar áudio" : "Gravar vídeo"}
        </span>
      </button>
    </>
  );
}

function SelectListField({ field, value, onChange }) {
  let options = [];
  try { options = field.options ? JSON.parse(field.options) : []; } catch {}

  return (
    <select
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
    >
      <option value="">Selecione...</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

function MultipleChoiceField({ field, value, onChange }) {
  let options = [];
  try { options = field.options ? JSON.parse(field.options) : []; } catch {}

  let selected = [];
  try { selected = value ? JSON.parse(value) : []; } catch { selected = value ? [value] : []; }

  const toggle = (opt) => {
    const next = selected.includes(opt) ? selected.filter(s => s !== opt) : [...selected, opt];
    onChange(next.length > 0 ? JSON.stringify(next) : "");
  };

  return (
    <div className="space-y-1.5">
      {options.map((opt) => (
        <label key={opt} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-muted/50 transition-colors">
          <input
            type="checkbox"
            checked={selected.includes(opt)}
            onChange={() => toggle(opt)}
            className="w-4 h-4 accent-primary"
          />
          <span className="text-sm">{opt}</span>
        </label>
      ))}
    </div>
  );
}

function HourMeterField({ value, onChange }) {
  const hm = parseHourMeter(value);
  const invalid = hourMeterIsInvalid(value);

  const handleChange = (field, val) => {
    const updated = { ...hm, [field]: val };
    const delta = hourMeterDelta(JSON.stringify(updated));
    updated.delta = delta || "";
    onChange(JSON.stringify(updated));
  };

  const delta = hourMeterDelta(value);

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Inicial</p>
          <Input
            type="number"
            inputMode="decimal"
            step="0.1"
            value={hm.start || ""}
            onChange={(e) => handleChange("start", e.target.value)}
            placeholder="0.0"
            className="h-11 rounded-xl"
          />
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Final</p>
          <Input
            type="number"
            inputMode="decimal"
            step="0.1"
            value={hm.end || ""}
            onChange={(e) => handleChange("end", e.target.value)}
            placeholder="0.0"
            className={`h-11 rounded-xl ${invalid ? "border-destructive focus-visible:ring-destructive" : ""}`}
          />
        </div>
      </div>
      {invalid && (
        <p className="text-xs font-medium text-destructive">
          O horímetro final não pode ser menor que o inicial.
        </p>
      )}
      <div className={`flex items-center justify-between px-3 py-2 rounded-xl border ${delta !== null && delta !== "" ? "bg-primary/10 border-primary/30" : "bg-muted/40 border-border"}`}>
        <p className="text-xs text-muted-foreground font-medium">Δ Horas trabalhadas</p>
        <p className={`text-sm font-bold ${delta !== null && delta !== "" ? "text-primary" : "text-muted-foreground"}`}>
          {delta !== null && delta !== "" ? `${delta} h` : "—"}
        </p>
      </div>
    </div>
  );
}

function MachineSelectorField({ value, onChange }) {
  const { data: machines = [], isLoading } = useQuery({
    queryKey: ["machines-active"],
    queryFn: () => base44.entities.Machine.filter({ active: true }, "sort_order", 200),
  });

  return (
    <select
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      disabled={isLoading}
      className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
    >
      <option value="">{isLoading ? "Carregando..." : "Selecione um trator..."}</option>
      {machines.map((m) => (
        <option key={m.id} value={m.name}>{m.name}</option>
      ))}
    </select>
  );
}

function ImplementSelectorField({ value, onChange }) {
  const { data: implements_ = [], isLoading } = useQuery({
    queryKey: ["implements-active"],
    queryFn: () => base44.entities.Implement.filter({ active: true }, "sort_order", 200),
  });

  return (
    <select
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      disabled={isLoading}
      className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60"
    >
      <option value="">{isLoading ? "Carregando..." : "Selecione um implemento..."}</option>
      {implements_.map((m) => (
        <option key={m.id} value={m.name}>{m.name}</option>
      ))}
    </select>
  );
}