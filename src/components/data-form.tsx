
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dailyLogSchema } from '@/lib/schema';
import { useIsMobile } from '@/hooks/use-mobile';
import { Label } from './ui/label';

interface DataFormProps {
  form: UseFormReturn<z.infer<typeof dailyLogSchema>>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
}

const formFieldsConfig = {
    aguaCruda: [
        { name: "aguaCruda_pH", label: "pH" },
        { name: "aguaCruda_cloroResidual", label: "Cloro Residual (mg/L)" },
        { name: "aguaCruda_color", label: "Color (UCV)" },
        { name: "aguaCruda_turbiedad", label: "Turbiedad (NTU)" },
    ],
    aguaCAF: [
        { name: "aguaCAF_pH", label: "pH" },
        { name: "aguaCAF_cloroResidual", label: "Cloro Residual (mg/L)" },
        { name: "aguaCAF_color", label: "Color (UCV)" },
        { name: "aguaCAF_turbiedad", label: "Turbiedad (NTU)" },
    ],
    dosificacion: [
        { name: "dosificacion_cal", label: "Cal (kg)" },
        { name: "dosificacion_polimero", label: "Polímero (L)" },
        { name: "dosificacion_hipoclorito", label: "Hipoclorito (L)" },
    ],
    erac: [
        { name: "erac_nivel", label: "Nivel (%)" },
        { name: "erac_presion", label: "Presión (bar)" },
        { name: "erac_cloroResidual", label: "Cloro Residual (mg/L)" },
    ],
    ebap: [
        { name: "ebap_nivel", label: "Nivel (%)" },
        { name: "ebap_presion", label: "Presión (bar)" },
        { name: "ebap_cloroResidual", label: "Cloro Residual (mg/L)" },
    ],
} as const;

const TABS = [
  { value: "aguaCruda", label: "Agua Cruda" },
  { value: "aguaCAF", label: "Agua CAF" },
  { value: "dosificacion", label: "Dosificación" },
  { value: "eracEbap", label: "ERAC/EBAP" },
  { value: "filtros", label: "Filtros" },
  { value: "observaciones", label: "Obs." },
];

export function DataForm({ form, onSubmit, children }: DataFormProps) {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = React.useState(TABS[0].value);

  const renderContent = () => (
    <>
      <div className={activeTab === 'aguaCruda' ? '' : 'hidden'}>
        <FormSection title="Agua Cruda" fields={formFieldsConfig.aguaCruda} form={form} />
      </div>
      <div className={activeTab === 'aguaCAF' ? '' : 'hidden'}>
        <FormSection title="Agua CAF" fields={formFieldsConfig.aguaCAF} form={form} />
      </div>
      <div className={activeTab === 'dosificacion' ? '' : 'hidden'}>
        <FormSection title="Dosificación" fields={formFieldsConfig.dosificacion} form={form} />
      </div>
      <div className={activeTab === 'eracEbap' ? '' : 'hidden'}>
        <div className="grid md:grid-cols-2 gap-8 mt-6">
          <FormSection title="ERAC" fields={formFieldsConfig.erac} form={form} />
          <FormSection title="EBAP" fields={formFieldsConfig.ebap} form={form} />
        </div>
      </div>
      <div className={activeTab === 'filtros' ? '' : 'hidden'}>
        <Card className="mt-6">
            <CardHeader>
                <CardTitle>Control de Filtros</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {Array.from({ length: 5 }, (_, i) => i + 1).map((num) => (
                    <div key={num} className="p-4 border rounded-lg space-y-4 bg-background">
                        <h4 className="font-semibold text-center">Filtro {num}</h4>
                        <FormField
                            control={form.control}
                            name={`filtro${num}_estado` as const}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Estado</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Seleccionar estado" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="En servicio">En servicio</SelectItem>
                                    <SelectItem value="Lavando">Lavando</SelectItem>
                                    <SelectItem value="Fuera de servicio">Fuera de servicio</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        <FormField
                            control={form.control}
                            name={`filtro${num}_tiempo` as const}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Tiempo (hs)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="Horas de servicio" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>
      <div className={activeTab === 'observaciones' ? '' : 'hidden'}>
        <Card className="mt-6">
            <CardHeader><CardTitle>Observaciones</CardTitle></CardHeader>
            <CardContent>
                <FormField
                    control={form.control}
                    name="observaciones"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Observaciones Generales</FormLabel>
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
      </div>
    </>
  );

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-8">
        {isMobile ? (
          <div className="space-y-2">
            <Label>Sección del Formulario</Label>
            <Select onValueChange={setActiveTab} value={activeTab}>
                <SelectTrigger>
                    <SelectValue placeholder="Seleccione una sección" />
                </SelectTrigger>
                <SelectContent>
                    {TABS.map(tab => (
                        <SelectItem key={tab.value} value={tab.value}>{tab.label}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <div className="mt-4">{renderContent()}</div>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                  {TABS.map(tab => (
                      <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
                  ))}
              </TabsList>
              <TabsContent value="aguaCruda">
                <FormSection title="Agua Cruda" fields={formFieldsConfig.aguaCruda} form={form} />
              </TabsContent>
              <TabsContent value="aguaCAF">
                <FormSection title="Agua CAF" fields={formFieldsConfig.aguaCAF} form={form} />
              </TabsContent>
              <TabsContent value="dosificacion">
                <FormSection title="Dosificación" fields={formFieldsConfig.dosificacion} form={form} />
              </TabsContent>
              <TabsContent value="eracEbap">
                <div className="grid md:grid-cols-2 gap-8 mt-6">
                  <FormSection title="ERAC" fields={formFieldsConfig.erac} form={form} />
                  <FormSection title="EBAP" fields={formFieldsConfig.ebap} form={form} />
                </div>
              </TabsContent>
              <TabsContent value="filtros">
                <Card className="mt-6">
                    <CardHeader>
                        <CardTitle>Control de Filtros</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {Array.from({ length: 5 }, (_, i) => i + 1).map((num) => (
                            <div key={num} className="p-4 border rounded-lg space-y-4 bg-background">
                                <h4 className="font-semibold text-center">Filtro {num}</h4>
                                <FormField
                                    control={form.control}
                                    name={`filtro${num}_estado` as const}
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Estado</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar estado" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                            <SelectItem value="En servicio">En servicio</SelectItem>
                                            <SelectItem value="Lavando">Lavando</SelectItem>
                                            <SelectItem value="Fuera de servicio">Fuera de servicio</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                    />
                                <FormField
                                    control={form.control}
                                    name={`filtro${num}_tiempo` as const}
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Tiempo (hs)</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="Horas de servicio" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        ))}
                    </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="observaciones">
                <Card className="mt-6">
                    <CardHeader><CardTitle>Observaciones</CardTitle></CardHeader>
                    <CardContent>
                        <FormField
                            control={form.control}
                            name="observaciones"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Observaciones Generales</FormLabel>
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
              </TabsContent>
          </Tabs>
        )}
        {children}
      </form>
    </Form>
  );
}

function FormSection({ title, fields, form }: { title: string, fields: readonly {name: any, label: string}[], form: UseFormReturn<any> }) {
    return (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {fields.map((f) => (
                    <FormField
                        key={f.name}
                        control={form.control}
                        name={f.name}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{f.label}</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.01" placeholder={`Valor para ${f.label}`} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                ))}
            </CardContent>
        </Card>
    );
}

    