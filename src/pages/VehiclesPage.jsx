import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { fa } from '../data/mock';
import AppBar from '../components/AppBar';
import Plate from '../components/Plate';
import Icon from '../components/Icon';
import Modal from '../components/Modal';

const LETTERS = ['الف', 'ب', 'ج', 'د', 'س', 'ص', 'ط', 'ق', 'ل', 'م', 'ن', 'و', 'ه', 'ی'];

export default function VehiclesPage() {
  const { vehicles, addVehicle, removeVehicle, setDefaultVehicle, showToast } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', model: '', p1: '', letter: 'ب', p2: '', region: '' });

  const submit = () => {
    if (!form.title || !form.p1 || !form.p2 || !form.region) {
      showToast('لطفاً همه فیلدها را تکمیل کنید', 'danger');
      return;
    }
    addVehicle({
      title: form.title,
      model: form.model || '—',
      color: '—',
      plate: { p1: form.p1, letter: form.letter, p2: form.p2, region: form.region },
    });
    setOpen(false);
    setForm({ title: '', model: '', p1: '', letter: 'ب', p2: '', region: '' });
    showToast('خودرو با موفقیت اضافه شد ✓');
  };

  return (
    <div className="screen-pad fade-in">
      <AppBar title="خودروهای ثبت‌شده" right={
        <button className="appbar-btn" onClick={() => setOpen(true)} aria-label="افزودن"><Icon name="plus" size={24} strokeWidth={2} /></button>
      } />

      {vehicles.map((v) => (
        <div className="card card-pad mb-8" key={v.id} style={{ marginBottom: 12 }}>
          <div className="row between center">
            <div className="row gap-12 center">
              <div className="lr-icon"><Icon name="car" size={22} /></div>
              <div>
                <div className="fw-700 row gap-6 center" style={{ fontSize: 14.5 }}>
                  {v.title}
                  {v.isDefault && <span className="badge badge-primary text-xs">پیش‌فرض</span>}
                </div>
                <div className="text-sm text-muted">{v.model} • رنگ {v.color}</div>
              </div>
            </div>
            <Plate plate={v.plate} size="sm" />
          </div>
          <div className="divider" />
          <div className="row gap-8">
            {!v.isDefault && (
              <button className="btn btn-ghost btn-sm grow" onClick={() => { setDefaultVehicle(v.id); showToast('به‌عنوان پیش‌فرض تنظیم شد'); }}>
                <Icon name="star" size={15} /> پیش‌فرض
              </button>
            )}
            <button className="btn btn-danger-outline btn-sm grow" onClick={() => {
              if (vehicles.length === 1) { showToast('حداقل یک خودرو باید ثبت باشد', 'danger'); return; }
              removeVehicle(v.id); showToast('خودرو حذف شد', 'danger');
            }}>
              <Icon name="trash" size={15} /> حذف
            </button>
          </div>
        </div>
      ))}

      <button className="add-vehicle-btn" onClick={() => setOpen(true)}>
        <Icon name="plus" size={16} strokeWidth={2.2} /> افزودن خودروی جدید
      </button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 style={{ margin: '0 0 14px', fontSize: 18 }}>افزودن خودرو</h3>
        <div className="field">
          <label>عنوان خودرو</label>
          <input className="input" placeholder="مثلاً ماشین شخصی" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="field">
          <label>مدل خودرو</label>
          <input className="input" placeholder="مثلاً پژو ۲۰۷" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
        </div>
        <div className="field">
          <label>شماره پلاک</label>
          <div className="row gap-8 ltr" style={{ flexDirection: 'row-reverse' }}>
            <input className="input" style={{ textAlign: 'center' }} placeholder="۶۶" maxLength={2} value={form.p1} onChange={(e) => setForm({ ...form, p1: e.target.value })} />
            <select className="select" style={{ flex: '0 0 84px' }} value={form.letter} onChange={(e) => setForm({ ...form, letter: e.target.value })}>
              {LETTERS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
            <input className="input" style={{ textAlign: 'center' }} placeholder="۷۴۵" maxLength={3} value={form.p2} onChange={(e) => setForm({ ...form, p2: e.target.value })} />
            <input className="input" style={{ flex: '0 0 64px', textAlign: 'center' }} placeholder="۱۲" maxLength={2} value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
          </div>
        </div>
        <button className="btn btn-primary mt-8" onClick={submit}>ثبت خودرو</button>
        <button className="btn btn-ghost mt-8" onClick={() => setOpen(false)}>انصراف</button>
      </Modal>
    </div>
  );
}
