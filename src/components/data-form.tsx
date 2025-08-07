
"use client";

import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import * as React from 'react';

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
        { name: "dosificacion_pac_ml_seg", label: "ml/seg" },
        { name: "dosificacion_pac_ppm", label: "ppm" },
    ],
} as const;

export function DataForm({ form, onSubmit, children }: DataFormProps) {
  
  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-8">
        <Card>
            <CardHeader><CardTitle>Registro de Datos</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                <FormField
                    control={form.control}
                    name="hora"
                    render={({ field }) => (
                        <FormItem className="max-w-xs">
                            <FormLabel>Hora</FormLabel>
                            <FormControl>
                                <Input type="text" placeholder="ej. 08:00" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FormSection title="Agua Cruda" fields={formFieldsConfig.aguaCruda} form={form} />
                    <FormSection title="Agua CAF" fields={formFieldsConfig.aguaCAF} form={form} />
                    <FormSection title="Dosificación PAC" fields={formFieldsConfig.dosificacion_pac} form={form} />
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <BombaSection title="EBAC" fields={['b1', 'b2', 'b3']} prefix="ebac" form={form} />
                   <BombaSection title="EBAP" fields={['b1', 'b4']} prefix="ebap" form={form} />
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
        </Card>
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
    { value: 'M', label: 'Marcha', color: 'bg-green-500' },
    { value: 'P', label: 'Parada', color: 'bg-red-500' },
    { value: 'L', label: 'Lavado', color: 'bg-sky-500' },
    { value: 'FS', label: 'Fuera de Servicio', color: 'bg-gray-500' },
] as const;


function BombaSection({ title, fields, prefix, form }: { title: string, fields: string[], prefix: "ebac" | "ebap", form: UseFormReturn<any> }) {
    return (
        <Card>
            <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {fields.map(field => (
                     <FormField
                        key={`${prefix}_${field}`}
                        control={form.control}
                        name={`${prefix}_${field}` as const}
                        render={({ field: formField }) => {
                            const selectedOption = selectOptions.find(o => o.value === formField.value);
                            return (
                                <FormItem>
                                    <FormLabel>{field.toUpperCase()}</FormLabel>
                                    <Select onValueChange={formField.onChange} defaultValue={formField.value}>
                                        <FormControl>
                                            <SelectTrigger className={cn(
                                                selectedOption?.value === 'M' && 'bg-green-100 dark:bg-green-900 border-green-500',
                                                selectedOption?.value === 'P' && 'bg-red-100 dark:bg-red-900 border-red-500',
                                                selectedOption?.value === 'L' && 'bg-sky-100 dark:bg-sky-900 border-sky-500',
                                                selectedOption?.value === 'FS' && 'bg-gray-100 dark:bg-gray-900 border-gray-500'
                                            )}>
                                                <SelectValue placeholder="Estado" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {selectOptions.map(option => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    <div className="flex items-center gap-2">
                                                        <span className={cn("inline-block w-3 h-3 rounded-full", option.color)}></span>
                                                        <span>{option.label}</span>
                                                    </div>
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
            control={form.control}
            name={`${prefix}_${num}` as const}
            render={({ field }) => {
                const selectedOption = selectOptions.find(o => o.value === field.value);
                return (
                    <FormItem>
                    <FormLabel>{num}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger className={cn(
                            selectedOption?.value === 'M' && 'bg-green-100 dark:bg-green-900 border-green-500',
                            selectedOption?.value === 'P' && 'bg-red-100 dark:bg-red-900 border-red-500',
                            selectedOption?.value === 'L' && 'bg-sky-100 dark:bg-sky-900 border-sky-500',
                            selectedOption?.value === 'FS' && 'bg-gray-100 dark:bg-gray-900 border-gray-500'
                        )}>
                            <SelectValue placeholder="Estado" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {selectOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center gap-2">
                                <span className={cn("inline-block w-3 h-3 rounded-full", option.color)}></span>
                                <span>{option.label}</span>
                            </div>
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
