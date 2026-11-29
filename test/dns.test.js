import { describe, it, expect } from 'vitest';
import { RECORDS, hostParams, parse, attrs } from '../tools/dns/namecheap.mjs';

describe('kinsey.pro DNS plan', () => {
  it('points the apex and www at GitHub Pages', () => {
    expect(RECORDS.filter((r) => r.host === '@' && r.type === 'A').map((r) => r.address)).toEqual(['185.199.108.153', '185.199.109.153', '185.199.110.153', '185.199.111.153']);
    expect(RECORDS.filter((r) => r.type === 'AAAA')).toHaveLength(4);
    expect(RECORDS.find((r) => r.host === 'www')).toMatchObject({ type: 'CNAME', address: 'debelg.github.io.' });
  });
  it('keeps the Private Email setup and the verification TXT', () => {
    expect(RECORDS.filter((r) => r.type === 'MX').map((r) => r.address)).toEqual(['mx1.privateemail.com.', 'mx2.privateemail.com.']);
    expect(RECORDS.some((r) => r.type === 'TXT' && r.address.startsWith('v=spf1 include:spf.privateemail.com'))).toBe(true);
    expect(RECORDS.some((r) => r.type === 'TXT' && r.address.startsWith('google-site-verification='))).toBe(true);
    expect(RECORDS.find((r) => r.host === 'mail')).toMatchObject({ type: 'CNAME', address: 'privateemail.com.' });
  });
  it('builds numbered setHosts parameters with MX prefs and EmailType', () => {
    const p = hostParams(RECORDS);
    expect(p.EmailType).toBe('MX');
    expect(p.HostName1).toBe('@');
    expect(p.RecordType9).toBe('CNAME');
    const mx = Object.keys(p).filter((k) => k.startsWith('MXPref'));
    expect(mx).toHaveLength(2);
    expect(Object.keys(p).filter((k) => k.startsWith('HostName'))).toHaveLength(RECORDS.length);
  });
  it('reads Namecheap responses', () => {
    expect(parse('<ApiResponse Status="OK" xmlns="x"><CommandResponse/></ApiResponse>').ok).toBe(true);
    const bad = parse('<ApiResponse Status="ERROR"><Errors><Error Number="1011150">Invalid request IP: 1.2.3.4</Error></Errors></ApiResponse>');
    expect(bad.ok).toBe(false);
    expect(bad.errors[0]).toMatch(/^1011150/);
    expect(attrs('<Domain Name="kinsey.pro" Expires="01/01/2027" />')).toEqual({ Name: 'kinsey.pro', Expires: '01/01/2027' });
  });
});
