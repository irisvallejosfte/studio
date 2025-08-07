
"use client";

import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import * as React from 'react';
import { format, parse } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dailyLogSchema } from '@/lib/schema';
import { Separator } from './ui/separator';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';


interface DataFormProps {
  form: UseFormReturn<z.infer<typeof dailyLogSchema>>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
}

const formFieldsConfig = {
    aguaCruda: [
        { name: "aguaCruda_caudal", label: "Caudal (m3/h)" },
        { name: "aguaCruda_turbidez", label: "Turb. (NTU)" },
        { name: "aguaCruda_pH", label: "pH" },
        { name: "aguaCruda_temperatura", label: "Temp. (°C)" },
    ],
    aguaCAF: [
        { name: "aguaCAF_turbidez", label: "Turb. (NTU)" },
        { name: "aguaCAF_pH", label: "pH" },
        { name: "aguaCAF_cloro", label: "Cloro (ppm)" },
    ],
    dosificacion_pac: [
        { name: "dosificacion_pac_ml_seg", label: "PAC ml/seg" },
        { name: "dosificacion_pac_ppm", label: "PAC ppm" },
    ],
    dosificacion_soda: [
        { name: "dosificacion_soda_ml_min", label: "SODA ml/min" },
        { name: "dosificacion_soda_ppm", label: "SODA ppm" },
    ],
} as const;

export function DataForm({ form, onSubmit, children }: DataFormProps) {
  
  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-8">
            <CardHeader><CardTitle>Registro de Datos</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
                     <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => {
                          const [inputValue, setInputValue] = React.useState<string>(
                            field.value ? format(field.value, "dd/MM/yyyy") : ""
                          );
                          const [popoverOpen, setPopoverOpen] = React.useState(false);

                          const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                            setInputValue(e.target.value);
                            const parsedDate = parse(e.target.value, 'dd/MM/yyyy', new Date());
                            if (!isNaN(parsedDate.getTime())) {
                              field.onChange(parsedDate);
                            } else if (e.target.value === "") {
                               field.onChange(undefined);
                            }
                          };

                          const handleDateSelect = (date: Date | undefined) => {
                            field.onChange(date);
                            if (date) {
                              setInputValue(format(date, "dd/MM/yyyy"));
                            }
                            setPopoverOpen(false);
                          };
                          
                          React.useEffect(() => {
                            if (field.value) {
                               const formattedDate = format(field.value, "dd/MM/yyyy");
                               if (inputValue !== formattedDate) {
                                   setInputValue(formattedDate);
                               }
                            } else {
                               setInputValue("");
                            }
                          }, [field.value]);

                          return (
                            <FormItem>
                              <FormLabel>Fecha</FormLabel>
                              <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                                <div className="relative">
                                  <FormControl>
                                    <Input
                                      placeholder="dd/mm/aaaa"
                                      value={inputValue}
                                      onChange={handleInputChange}
                                      className="pr-10"
                                    />
                                  </FormControl>
                                  <PopoverTrigger asChild>
                                    <button
                                      type="button"
                                      className="absolute inset-y-0 right-0 flex items-center pr-3"
                                    >
                                      <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                                    </button>
                                  </PopoverTrigger>
                                </div>
                                <PopoverContent className="w-auto p-0" align="start">
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={handleDateSelect}
                                    disabled={(date) =>
                                      date > new Date() || date < new Date("1900-01-01")
                                    }
                                    initialFocus
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )
                        }}
                    />
                    <FormField
                        control={form.control}
                        name="hora"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Hora</FormLabel>
                                <FormControl>
                                    <Input type="text" placeholder="ej. 08:00" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                
                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FormSection title="Agua Cruda" fields={formFieldsConfig.aguaCruda} form={form} />
                    <FormSection title="Agua CAF" fields={formFieldsConfig.aguaCAF} form={form} />
                    <FormSection title="Dosificación PAC" fields={formFieldsConfig.dosificacion_pac} form={form} />
                    <FormSection title="Dosificación SODA" fields={formFieldsConfig.dosificacion_soda} form={form} />
                </div>

                <Separator />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                   <BombaSection title="EBAC" fields={['b1', 'b2', 'b3', 'b4']} prefix="ebac" form={form} />
                   <BombaSection title="EBAP" fields={['b1', 'b2', 'b3', 'b4']} prefix="ebap" form={form} />
                </div>
                
                <Separator />

                <Card>
                    <CardHeader><CardTitle>Control de Filtros</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <ModuleSection title="Módulo A" prefix="moduloA" form={form} />
                        <ModuleSection title="Módulo B" prefix="moduloB" form={form} />
                    </CardContent>
                </Card>
                
                <Separator />

                <FormField
                    control={form.control}
                    name="observaciones"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Observaciones</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Añada cualquier observación relevante del día..."
                            className="resize-y min-h-[100px]"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

            </CardContent>
        {children}
      </form>
    </Form>
  );
}

function FormSection({ title, fields, form }: { title: string, fields: readonly {name: any, label: string}[], form: UseFormReturn<any> }) {
    return (
        <div className="space-y-4">
            <h3 className="font-medium text-lg">{title}</h3>
            {fields.map((f) => (
                <FormField
                    key={f.name}
                    control={form.control}
                    name={f.name}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{f.label}</FormLabel>
                            <FormControl>
                                <Input type="text" placeholder={`Valor para ${f.label}`} {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            ))}
        </div>
    );
}

const selectOptions = [
    { value: 'M', label: 'Marcha' },
    { value: 'P', label: 'Purgado' },
    { value: 'D', label: 'Detenido' },
    { value: 'R', label: 'Remoto' },
    { value: 'L', label: 'Lavado' },
    { value: '0', label: 'Local' },
    { value: 'FS', label: 'Fuera de Servicio' },
] as const;


function BombaSection({ title, fields, prefix, form }: { title: string, fields: string[], prefix: "ebac" | "ebap", form: UseFormReturn<any> }) {
    return (
        <Card>
            <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {fields.map(field => (
                     <FormField
                        key={`${prefix}_${field}`}
                        control={form.control}
                        name={`${prefix}_${field}` as const}
                        render={({ field: formField }) => {
                            return (
                                <FormItem>
                                    <FormLabel>{field.toUpperCase()}</FormLabel>
                                    <Select onValueChange={formField.onChange} defaultValue={formField.value}>
                                        <FormControl>
                                            <SelectTrigger className={cn(
                                                formField.value === 'M' && 'bg-green-100 dark:bg-green-900 border-green-500',
                                                formField.value === 'D' && 'bg-red-100 dark:bg-red-900 border-red-500',
                                                formField.value === 'L' && 'bg-blue-100 dark:bg-blue-900 border-blue-500',
                                                formField.value === 'FS' && 'bg-gray-400 dark:bg-gray-700 border-gray-600',
                                            )}>
                                                <SelectValue placeholder="Estado" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {selectOptions.map(option => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )
                        }}
                    />
                ))}
            </CardContent>
        </Card>
    );
}


function ModuleSection({ title, prefix, form }: { title: string, prefix: "moduloA" | "moduloB", form: UseFormReturn<any> }) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-lg">{title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['1', '2', '3', '4'].map(num => (
          <FormField
            key={`${prefix}_${num}`}
            name={`${prefix}_${num}` as const}
            control={form.control}
            render={({ field }) => {
                return (
                    <FormItem>
                    <FormLabel>{num}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger className={cn(
                           field.value === 'M' && 'bg-green-100 dark:bg-green-900 border-green-500',
                           field.value === 'D' && 'bg-red-100 dark:bg-red-900 border-red-500',
                           field.value === 'L' && 'bg-blue-100 dark:bg-blue-900 border-blue-500',
                           field.value === 'FS' && 'bg-gray-400 dark:bg-gray-700 border-gray-600',
                        )}>
                            <SelectValue placeholder="Estado" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {selectOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>
                               {option.label}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )
            }}
          />
        ))}
      </div>
    </div>
  );
}
