import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const TambahSiswa = () => {
    const [kode,setKode]=useState('')
    const [nama,setNama]=useState('')
    const [alamat,setAlamat]=useState('')
    const [tgl_lahir,setTglLahir]=useState('')
    const [jurusan,setJurusan]=useState('')
    const navigate=useNavigate()

    const simpanSiswa=async(e)=>{
        e.preventDefault()
        await axios.post('http://localhost:4000/siswa',
            {
                kode:Number(kode),
                nama:nama,
                alamat:alamat,
                tgl_lahir:tgl_lahir,
                jurusan:jurusan
            }
        )
        navigate('/')
    }

  return (
    <div>
        <form onSubmit={simpanSiswa}>
            <div>
                <label>Kode Siswa: </label>
                <input type='text' value={kode} onChange={(e)=>setKode(e.target.value)}></input>
            </div>
            <div>
                <label>Nama Siswa: </label>
                <input type='text' value={nama} onChange={(e)=>setNama(e.target.value)}></input>
            </div>
            <div>
                <label>Alamat: </label>
                <input type='text' value={alamat} onChange={(e)=>setAlamat(e.target.value)}></input>
            </div>
            <div>
                <label>Tanggal Lahir: </label>
                <input type='text' value={tgl_lahir} onChange={(e)=>setTglLahir(e.target.value)}></input>
            </div>
            <div>
                <label>Jurusan: </label>
                <input type='text' value={jurusan} onChange={(e)=>setJurusan(e.target.value)}></input>
            </div>
            <div>
                <button type='submit'>Simpan</button>
            </div>
        </form>
    </div>
  )
}

export default TambahSiswa